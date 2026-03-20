import { useNavigate, useLocation } from "react-router-dom";

function Navbar({ servicesRef, aboutRef }) {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollTo = (ref) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        ref?.current?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      ref?.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div style={nav}>
      <h2>🐾 Puddle Haven</h2>

      <div>
        <span style={link} onClick={() => navigate("/")}>Home</span>
        <span style={link} onClick={() => scrollTo(servicesRef)}>Services</span>
        <span style={link} onClick={() => scrollTo(aboutRef)}>About Us</span>
        <span style={link} onClick={() => navigate("/book")}>Book</span>
        <span style={link} onClick={() => navigate("/dashboard")}>Dashboard</span>
      </div>
    </div>
  );
}

export default Navbar;

const nav = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 40px",
  background: "linear-gradient(90deg,#03045e,#00b4d8)",
  color: "#fff",
};

const link = {
  margin: "0 15px",
  cursor: "pointer",
};