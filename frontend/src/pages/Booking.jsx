import { useState, useEffect } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

function Booking() {
  const location = useLocation();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  const [msg, setMsg] = useState("");

  // ✅ AUTO FILL SERVICE
  useEffect(() => {
    if (location.state?.service) {
      setForm((prev) => ({
        ...prev,
        service: location.state.service,
      }));
    }
  }, [location.state]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/book",
        form
      );

      setMsg(res.data.message);

      setForm({
        name: "",
        phone: "",
        service: "",
        date: "",
        time: "",
      });
    } catch (err) {
      setMsg(err.response?.data?.message || "❌ Error");
    }
  };

  return (
    <div style={container}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Book Appointment</h2>

        {/* SHOW SELECTED PACKAGE */}
        {form.service && (
          <div style={selectedBox}>
            Selected Package: <b>{form.service}</b>
          </div>
        )}

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <select
          name="service"
          value={form.service}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          <option>Styling Package</option>
          <option>Advanced Grooming</option>
          <option>Pawsome Bath</option>
          <option>Bath + Oil Massage</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <select
          name="time"
          value={form.time}
          onChange={handleChange}
          required
        >
          <option value="">Select Time</option>
          <option>10:00</option>
          <option>11:00</option>
          <option>12:00</option>
          <option>02:00</option>
          <option>03:00</option>
        </select>

        <button type="submit">Book Now</button>

        <p>{msg}</p>
      </form>
    </div>
  );
}

export default Booking;

// STYLES
const container = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  height: "90vh",
  background: "linear-gradient(135deg,#03045e,#00b4d8)",
};

const formStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "15px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  width: "300px",
};

const selectedBox = {
  background: "#90e0ef",
  padding: "10px",
  borderRadius: "10px",
  textAlign: "center",
};