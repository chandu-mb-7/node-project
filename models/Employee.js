const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: String,
  age: Number,
  department: String,
  salary: Number,
  company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" }
});

module.exports = mongoose.model("Employee", employeeSchema);
