const mongoose = require("mongoose");

const petSchema = new mongoose.Schema({
  name: String,
  breed: String,
  age: Number,
  notes: String,
}, { timestamps: true });

module.exports = mongoose.model("Pet", petSchema);