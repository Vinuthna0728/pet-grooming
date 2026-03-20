const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const twilio = require("twilio");
require("dotenv").config();

const app = express();

// ==========================================
// ✅ MIDDLEWARE
// ==========================================
app.use(cors({
  origin: "*"
}));
app.use(express.json());

// ==========================================
// ✅ MONGODB CONNECT
// ==========================================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => {
    console.log("❌ DB Error:", err.message);
    process.exit(1);
  });

// ==========================================
// ✅ TWILIO SETUP
// ==========================================
const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH
);

// ==========================================
// ✅ SCHEMA
// ==========================================
const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    service: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
  },
  { timestamps: true }
);

const Booking = mongoose.model("Booking", bookingSchema);

// ==========================================
// 🏠 ROOT ROUTE
// ==========================================
app.get("/", (req, res) => {
  res.send("🚀 Puddle Haven API Running...");
});

// ==========================================
// 📲 TEST WHATSAPP
// ==========================================
app.get("/test-whatsapp", async (req, res) => {
  try {
    const message = await client.messages.create({
      body: "🚀 Test message from Puddle Haven",
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: process.env.OWNER_NUMBER,
    });

    console.log("✅ WhatsApp Sent:", message.sid);
    res.send("✅ WhatsApp sent!");
  } catch (err) {
    console.log("❌ WhatsApp Error:", err.message);
    res.status(500).send("❌ Error sending WhatsApp");
  }
});

// ==========================================
// 📅 CREATE BOOKING
// ==========================================
app.post("/api/book", async (req, res) => {
  try {
    const { name, phone, service, date, time } = req.body;

    if (!name || !phone || !service || !date || !time) {
      return res.status(400).json({
        message: "❌ All fields required",
      });
    }

    // ❌ Prevent double booking
    const existing = await Booking.findOne({ date, time });
    if (existing) {
      return res.status(400).json({
        message: "❌ This slot already booked",
      });
    }

    // ✅ Save booking
    const booking = new Booking({
      name,
      phone,
      service,
      date,
      time,
    });

    await booking.save();
    console.log("✅ Booking saved");

    // 📲 SEND WHATSAPP
    const msg = `
🐾 New Booking

Name: ${name}
Phone: ${phone}
Service: ${service}
Date: ${date}
Time: ${time}
`;

    await client.messages.create({
      body: msg,
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: process.env.OWNER_NUMBER,
    });

    console.log("✅ WhatsApp sent");

    res.json({
      message: "✅ Booking successful",
    });

  } catch (err) {
    console.log("❌ ERROR:", err.message);
    res.status(500).json({
      error: "Server error",
    });
  }
});

// ==========================================
// 📊 GET BOOKINGS
// ==========================================
app.get("/api/bookings", async (req, res) => {
  try {
    const data = await Booking.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// ❌ DELETE BOOKING
// ==========================================
app.delete("/api/bookings/:id", async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// 🚀 START SERVER (IMPORTANT FOR DEPLOY)
// ==========================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});