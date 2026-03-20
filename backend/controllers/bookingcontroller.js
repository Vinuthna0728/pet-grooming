const Booking = require("../models/booking");
const twilio = require("twilio");

console.log("🚀 Booking Controller Loaded");

// ✅ CREATE BOOKING
exports.createBooking = async (req, res) => {
  try {
    console.log("🔥 createBooking called");

    const { name, phone, service, date, time } = req.body;

    // 🔍 Validate fields
    if (!name || !phone || !service || !date || !time) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }

    // ✅ Save to DB
    const booking = await Booking.create({
      name,
      phone,
      service,
      date,
      time,
    });

    console.log("📥 Booking Saved:", booking._id);

    // ✅ Twilio Setup
    const sid = process.env.TWILIO_SID;
    const auth = process.env.TWILIO_AUTH;

    if (!sid || !auth) {
      console.log("⚠️ Twilio credentials missing");
      return res.status(201).json({
        success: true,
        booking,
        msg: "Booking saved (WhatsApp not configured)",
      });
    }

    const client = twilio(sid, auth);

    const from = process.env.TWILIO_WHATSAPP_NUMBER || "whatsapp:+14155238886";
    const owner = process.env.OWNER_NUMBER || "whatsapp:+91XXXXXXXXXX";

    // 📲 Format customer number
    const digits = phone.replace(/\D/g, "");
    const customer = `whatsapp:+91${digits.slice(-10)}`;

    // 📲 MESSAGE TO OWNER
    try {
      await client.messages.create({
        from,
        to: owner,
        body: `🐾 *New Booking Alert!*

Name: ${name}
Service: ${service}
Date: ${date}
Time: ${time}
Phone: ${phone}`,
      });

      console.log("✅ WhatsApp sent to Owner");
    } catch (err) {
      console.log("❌ Owner WhatsApp Error:", err.message);
    }

    // 📲 MESSAGE TO CUSTOMER
    try {
      await client.messages.create({
        from,
        to: customer,
        body: `🐶 *Booking Confirmed!*

Hi ${name}, your ${service} booking is confirmed.

📅 Date: ${date}
⏰ Time: ${time}

See you at Puddle Haven 🐾`,
      });

      console.log("✅ WhatsApp sent to Customer");
    } catch (err) {
      console.log("❌ Customer WhatsApp Error:", err.message);
    }

    // ✅ Final response
    res.status(201).json({
      success: true,
      booking,
    });

  } catch (err) {
    console.error("❌ ERROR:", err.message);

    // 🔥 VERY IMPORTANT (shows actual error to frontend)
    res.status(500).json({
      success: false,
      msg: err.message,
    });
  }
};



// ✅ GET BOOKINGS (Dashboard)
exports.getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (err) {
    console.error("❌ Fetch Error:", err.message);

    res.status(500).json({
      success: false,
      msg: "Error fetching bookings",
    });
  }
};