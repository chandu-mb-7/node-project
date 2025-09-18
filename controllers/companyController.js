const Company = require("../models/Company");
const Employee = require("../models/Employee");

// Add company 
const addCompany = async (req, res) => {
  try {
    const data = req.body.companies || [req.body]; 
    const instcomp = await Company.insertMany(data);
    res.json({
      success: true,
      message: "Company(s) added successfully!",
      data: instcomp
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      data: []
    });
  }
};

// Add employee 
const addEmployee = async (req, res) => {
  try {
    const data = req.body.employees || [req.body]; 
    const emp = await Employee.insertMany(data);
    res.json({
      success: true,
      message: "Employee(s) added successfully!",
      data: emp
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      data: []
    });
  }
};

// Get all employees with company info
const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate("company");
    res.json({
      success: employees.length > 0,
      message: employees.length > 0 ? "Employees fetched successfully" : "No employees found",
      data: employees
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      data: []
    });
  }
};

// Get high salary employees
const highSalEmp = async (req, res) => {
  try {
    const employees = await Employee.find({ salary: { $gt: 1000000 } })
      .select("name department salary");
    res.json({
      success: employees.length > 0,
      message: employees.length > 0 ? "High salary employees fetched" : "No high salary employees found",
      data: employees
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
      data: []
    });
  }
};


//updByDpt

const updbydpt = async (req, res) => {
  try {
    const updates = req.body; // [{ department, increment }]
    if (!Array.isArray(updates) || !updates.length)
      return res.status(400).json({ success: false, message: "Provide updates", data: [] });

    let updatedEmployees = [];

    for (const deptUpd of updates) {
      if (!deptUpd.department || deptUpd.increment == null) continue;
      await Employee.updateMany(
        { department: deptUpd.department },
        { $inc: { salary: deptUpd.increment } }
      );
      updatedEmployees.push(...await Employee.find({ department: deptUpd.department })); //...spread operator -add all into-updemp
    }

    res.json({
      success: updatedEmployees.length > 0,
      message: updatedEmployees.length ? "Salaries updated" : "No employees updated",
      data: updatedEmployees
    });

  } catch (err) {
    res.status(500).json({ success: false, message: "Error occurred", data: [] });
  }
};


//deleting 



const dltEmp = async (req, res) => {
  try {
    const { blockSalary, deleteSalary } = req.body;
    if (!blockSalary || !deleteSalary)
      return res.json({ success: false, message: "Provide blockSalary and deleteSalary", data: [] });

    if (deleteSalary === blockSalary) {
      return res.json({
        success: false,
        message: `Cannot delete ${blockSalary} per annum employee(s)!`,
        data: []
      });
    }


    const toDelete = await Employee.find({ salary: deleteSalary });

    if (!toDelete.length) {
      return res.json({ success: false, message: "No employees found with this salary", data: [] });
    }
 
    await Employee.deleteMany({ salary: deleteSalary });

    res.json({ success: true, message: "Deletion completed", data: [] });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message, data: [] });
  }
};




module.exports = { addCompany, addEmployee, getEmployees, highSalEmp, updbydpt, dltEmp };
