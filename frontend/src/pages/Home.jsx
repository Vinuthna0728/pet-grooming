import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

function Home({ servicesRef, aboutRef }) {
  const navigate = useNavigate();

  const goToBooking = (service) => {
    navigate("/book", { state: { service } });
  };

  const scrollToServices = () => {
    servicesRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={container}>
      {/* HERO SECTION */}
      <div style={hero}>
        <div>
          <h1 style={title}>Welcome to Puddle Haven 🐾</h1>
          <p style={subtitle}>
            Premium grooming, care & love for your pets ✨
          </p>

          <div style={{ marginTop: "20px" }}>
            <button style={btn} onClick={() => navigate("/book")}>
              Book Appointment
            </button>

            <button style={btnOutline} onClick={scrollToServices}>
              View Services
            </button>
          </div>
        </div>

        <motion.img
          src="https://images.unsplash.com/photo-1558788353-f76d92427f16"
          alt="pet"
          style={image}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* SERVICES SECTION */}
      <div ref={servicesRef} style={servicesSection}>
        <h2 style={sectionTitle}>Our Premium Packages</h2>

        <div style={grid}>
          {packages.map((p, i) => (
            <motion.div key={i} style={card} whileHover={{ scale: 1.05 }}>
              <h3 style={cardTitle}>{p.name}</h3>

              <h1 style={price}>₹{p.price}</h1>

              {p.subscribe && (
                <p style={subscribe}>Save @ ₹{p.subscribe}</p>
              )}

              <ul style={list}>
                {p.features.map((f, idx) => (
                  <li key={idx}>✔ {f}</li>
                ))}
              </ul>

              <button
                style={btnPrimary}
                onClick={() => goToBooking(p.name)}
              >
                Book Now
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* STATS SECTION */}
      <div style={statsSection}>
        <h2>🐶 Our Impact</h2>

        <div style={stats}>
          <div style={statCard}>
            <h1>100+</h1>
            <p>Happy Pets</p>
          </div>

          <div style={statCard}>
            <h1>250+</h1>
            <p>Bookings Done</p>
          </div>

          <div style={statCard}>
            <h1>4.9⭐</h1>
            <p>Customer Rating</p>
          </div>
        </div>
      </div>

      {/* FOOTER / ABOUT */}
      <div ref={aboutRef} style={footer}>
        <div style={footerGrid}>
          <div>
            <h3>Puddle Haven 🐾</h3>
            <p style={footerText}>
              Premium pet grooming and care services in Bangalore.
            </p>
          </div>

          <div>
            <h4>Contact</h4>
            <p>📞 +91 8197009533</p>
            <p>📧 puddlehaven0728@gmail.com</p>
            <p>📍 Bangalore, India</p>
          </div>

          <div>
            <h4>Services</h4>
            <p>Grooming</p>
            <p>Boarding</p>
            <p>Training</p>
            <p>Swimming</p>
          </div>
        </div>

        <p style={copyright}>
          © 2026 Puddle Haven. All rights reserved.
        </p>
      </div>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/918431567437?text=Hello%20Puddle%20Haven%20I%20want%20to%20book"
        target="_blank"
        rel="noopener noreferrer"
        style={whatsappBtn}
      >
        💬
      </a>
    </div>
  );
}

export default Home;

//////////////////////////////////////////////////

const packages = [
  {
    name: "Styling Package",
    price: 2150,
    subscribe: 6199,
    features: [
      "Bath + Conditioner",
      "Blow Dry",
      "Hair Styling",
      "Nail Clipping",
      "Ear Cleaning",
    ],
  },
  {
    name: "Advanced Grooming",
    price: 1499,
    subscribe: 3999,
    features: ["Bath", "Blow Dry", "Combing", "Teeth Cleaning"],
  },
  {
    name: "Pawsome Bath",
    price: 1150,
    subscribe: 3300,
    features: ["Bath", "Blow Dry", "Brushing"],
  },
  {
    name: "Bath + Oil Massage",
    price: 1600,
    features: ["Bath", "Blow Dry", "Oil Massage"],
  },
];

//////////////////////////////////////////////////

// 🎨 STYLES

const container = {
  background: "linear-gradient(135deg,#03045e,#00b4d8)",
  color: "#fff",
  minHeight: "100vh",
};

const hero = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "40px",
  flexWrap: "wrap",
};

const title = { fontSize: "38px", fontWeight: "bold" };

const subtitle = { marginTop: "10px", maxWidth: "500px" };

const btn = {
  padding: "12px 20px",
  borderRadius: "10px",
  border: "none",
  marginRight: "10px",
  cursor: "pointer",
};

const btnOutline = {
  padding: "12px 20px",
  borderRadius: "10px",
  border: "1px solid #fff",
  background: "transparent",
  color: "#fff",
  cursor: "pointer",
};

const image = {
  width: "280px",
  borderRadius: "20px",
};

const servicesSection = {
  padding: "40px",
  textAlign: "center",
};

const sectionTitle = {
  fontSize: "30px",
  marginBottom: "20px",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px,1fr))",
  gap: "20px",
};

const card = {
  background: "rgba(255,255,255,0.15)",
  padding: "20px",
  borderRadius: "20px",
};

const cardTitle = { fontSize: "18px" };

const price = {
  fontSize: "26px",
  color: "#90e0ef",
};

const subscribe = { color: "lightgreen" };

const list = {
  marginTop: "10px",
  lineHeight: "1.6",
  textAlign: "left",
};

const btnPrimary = {
  marginTop: "10px",
  padding: "10px",
  borderRadius: "10px",
  border: "none",
  cursor: "pointer",
};

const statsSection = {
  padding: "40px",
  textAlign: "center",
};

const stats = {
  display: "flex",
  justifyContent: "center",
  gap: "20px",
  flexWrap: "wrap",
};

const statCard = {
  background: "#fff",
  color: "#000",
  padding: "20px",
  borderRadius: "15px",
};

const footer = {
  padding: "40px",
  background: "rgba(0,0,0,0.3)",
};

const footerGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px,1fr))",
  gap: "20px",
};

const footerText = { fontSize: "14px" };

const copyright = {
  textAlign: "center",
  marginTop: "20px",
};

const whatsappBtn = {
  position: "fixed",
  bottom: "20px",
  right: "20px",
  background: "#25D366",
  color: "#fff",
  width: "60px",
  height: "60px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textDecoration: "none",
  fontSize: "24px",
};