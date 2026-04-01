const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  specialization: String
});

module.exports = mongoose.model("Doctor", schema);