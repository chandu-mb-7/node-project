const connectMySQL = require("../config/mysql");


// Insert 
const createDepartments = (req, res) => {
  const data = req.body.departments || [req.body]; 
  const values = data.map(d => [d.hr_consultancy, d.software]);

  connectMySQL().query(
    "INSERT INTO department (hr_consultancy, software) VALUES ?",
    [values],
    (err) => {
      if (err) return res.status(500).send(err);
      res.send(" Department(s) inserted successfully!");
    }
  );
};


// Get all departments
const getDepartments = (req, res) => {
  connectMySQL().query("SELECT * FROM department", (err, rows) => {
    if (err) return res.status(500).send(err);
    res.send(rows);
  });
};

module.exports = { getDepartments, createDepartments };
