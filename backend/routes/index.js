const router = require("express").Router();
const {
  createBooking,
  getBookings,
} = require("../controllers/bookingController");

// POST → Save booking
router.post("/book", createBooking);

// GET → Fetch bookings
router.get("/book", getBookings);

module.exports = router;