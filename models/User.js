const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name:  String,
  fname: String,
  lname: String,
  email: { type: String,  unique: true },
  password: { type: String, required: true }
});

module.exports = mongoose.model("User", userSchema);
