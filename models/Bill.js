const mongoose = require("mongoose");

const schema = new mongoose.Schema({
    patient: String,
    amount: Number
});

module.exports = mongoose.model("Bill", schema);