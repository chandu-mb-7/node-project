const mongoose = require("mongoose");

const companySchema = new mongoose.Schema({
  name:String,
  location: String,
  established: Number
});

module.exports = mongoose.model("Company", companySchema);
