import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/navbar";
import { useRef } from "react";

function App() {
  const servicesRef = useRef(null);
  const aboutRef = useRef(null);

  return (
    <>
      {/* ✅ ONLY ONE NAVBAR HERE */}
      <Navbar servicesRef={servicesRef} aboutRef={aboutRef} />

      <Routes>
        <Route
          path="/"
          element={<Home servicesRef={servicesRef} aboutRef={aboutRef} />}
        />
        <Route path="/book" element={<Booking />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}

export default App;