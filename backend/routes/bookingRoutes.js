const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
} = require("../controllers/bookingcontroller");

// POST → create booking
router.post("/book", createBooking);

// GET → fetch bookings
router.get("/book", getBookings);

module.exports = router;