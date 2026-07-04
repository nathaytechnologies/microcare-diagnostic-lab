import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";
import logo from "../../assets/images/logo.png";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={scrolled ? "navbar scrolled" : "navbar"}>
      <div className="nav-container">

        {/* Logo */}
        <Link
          to="/"
          className="logo-section"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={logo}
            alt="Microcare Diagnostic Lab"
            className="logo"
          />

          <div className="logo-text">
            <h2>Microcare</h2>
            <span>Diagnostic Lab</span>
          </div>
        </Link>

        {/* Menu */}
        <ul className={menuOpen ? "nav-links active" : "nav-links"}>

          <li>
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
          </li>

          <li>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Services
            </a>
          </li>

          <li>
            <a href="#packages" onClick={() => setMenuOpen(false)}>
              Packages
            </a>
          </li>

          <li>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
          </li>

          <li>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </li>

        </ul>

        {/* Right Side */}
        <div className="nav-right">

          <Link
            to="/appointment"
            className="primary-btn"
            onClick={() => setMenuOpen(false)}
          >
            Book Appointment
          </Link>

          <a
            href="https://wa.me/917385346634"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <FaWhatsapp />
          </a>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;