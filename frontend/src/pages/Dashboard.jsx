import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const res = await axios.get("http://localhost:5000/api/bookings");
    setData(res.data);
  };

  const filtered = data.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.phone.includes(search) ||
    b.service.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) return;

    await axios.delete(`http://localhost:5000/api/bookings/${id}`);
    fetchBookings();
  };

  return (
    <div style={container}>
      <h1>📊 Dashboard</h1>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={searchBar}
      />

      <h3>Total: {filtered.length}</h3>

      <table style={table}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((b) => (
            <tr key={b._id}>
              <td>{b.name}</td>
              <td>{b.phone}</td>
              <td>{b.service}</td>
              <td>{b.date}</td>
              <td>{b.time}</td>
              <td>
                <button
                  style={delBtn}
                  onClick={() => handleDelete(b._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;

const container = {
  minHeight: "100vh",
  padding: "30px",
  background: "linear-gradient(135deg,#03045e,#00b4d8)",
  color: "#fff",
};

const searchBar = {
  padding: "10px",
  marginBottom: "20px",
  borderRadius: "10px",
  border: "none",
};

const table = {
  width: "100%",
  background: "#fff",
  color: "#000",
  borderRadius: "10px",
};

const delBtn = {
  background: "red",
  color: "#fff",
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  cursor: "pointer",
};