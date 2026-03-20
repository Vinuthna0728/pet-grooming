
const cron = require("node-cron");
const Booking = require("./models/booking");
const nodemailer = require("nodemailer");
const dns = require("dns");

dns.setDefaultResultOrder("ipv4first");

// Email setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

// ✅ Run every day at 9 AM
cron.schedule("0 9 * * *", async () => {
  try {
    console.log("⏰ Running grooming reminder job...");

    const bookings = await Booking.find({
      service: "grooming",
      reminderSent: false,
    });

    console.log("👉 Bookings found:", bookings.length);

    const now = new Date();

    for (let booking of bookings) {
      if (!booking.email) {
        console.log("❌ No email found, skipping...");
        continue;
      }

      const bookingDate = new Date(booking.date);

      const diffTime = now.getTime() - bookingDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      console.log(`👉 ${booking.name} - DiffDays: ${diffDays}`);

      if (diffDays >= 30) {
        try {
          console.log(`📨 Sending reminder to ${booking.email}`);

          await transporter.sendMail({
            from: process.env.EMAIL,
            to: booking.email,
            subject: "🐶 Grooming Reminder - Puddle Haven",
            text: `Hi ${booking.name},

It's been a while since your last grooming 🐶✨  
Your pet deserves some pampering!

👉 Book your next grooming session at Puddle Haven today 🐾`,
          });

          console.log(`✅ Email sent to ${booking.email}`);

          booking.reminderSent = true;
          await booking.save();

        } catch (err) {
          console.log("❌ Email error:", err.message);
        }
      }
    }

  } catch (err) {
    console.error("❌ Cron error:", err.message);
  }
}, {
  timezone: "Asia/Kolkata"
});