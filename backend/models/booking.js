const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  phone: String,
  service: String,
  date: String,
  time: String,
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);