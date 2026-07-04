import "./Footer.css";
import logo from "../../assets/images/logo.png";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company */}

        <div className="footer-col">

          <img src={logo} alt="Microcare" className="footer-logo"/>

          <p>
            Microcare Diagnostic Lab is committed to delivering
            reliable, accurate and affordable pathology &
            diagnostic services using advanced technology.
          </p>

          <div className="social-icons">

            <a href="#"><FaFacebookF /></a>

            <a href="#"><FaInstagram /></a>

            <a href="#"><FaLinkedinIn /></a>

            <a href="https://wa.me/919999999999">
              <FaWhatsapp />
            </a>

          </div>

        </div>

        {/* Links */}

        <div className="footer-col">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>

          <a href="#about">About</a>

          <a href="#services">Services</a>

          <a href="#packages">Packages</a>

          <a href="#contact">Contact</a>

        </div>

        {/* Services */}

        <div className="footer-col">

          <h3>Our Services</h3>

          <a href="#">Blood Test</a>

          <a href="#">Full Body Checkup</a>

          <a href="#">Thyroid Profile</a>

          <a href="#">Home Collection</a>

          <a href="#">Health Packages</a>

        </div>

        {/* Contact */}

        <div className="footer-col">

          <h3>Contact</h3>

          <p><FaPhoneAlt /> +91 9876543210</p>

          <p><FaEnvelope /> info@microcarelab.com</p>

          <p><FaMapMarkerAlt /> Maharashtra, India</p>

        </div>

      </div>

      <div className="footer-bottom">
  <p>
    © {new Date().getFullYear()} Microcare Diagnostic Lab. All Rights Reserved.
  </p>

  <p className="developer-credit">
    Designed & Developed by{" "}
    <a
      href="https://www.instagram.com/nathaytechnologies"
      target="_blank"
      rel="noopener noreferrer"
    >
      Nathay Technologies
    </a>
  </p>
</div>

    </footer>
  );
}

export default Footer;