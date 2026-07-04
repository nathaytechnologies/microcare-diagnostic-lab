import "./Hero.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheckCircle,
  FaFlask,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaChevronDown,
} from "react-icons/fa";

import doctor from "../../assets/images/doctor.png";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background Shapes */}
      <div className="hero-circle circle1"></div>
      <div className="hero-circle circle2"></div>

      <div className="container hero-container">

        {/* LEFT SIDE */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <span className="hero-tag">
            <FaFlask />
            Trusted Diagnostic Laboratory
          </span>

          <h1>
            Accurate <span>Diagnostics</span>
            <br />
            For Better Healthcare
          </h1>

          <p>
            Microcare Diagnostic Lab provides accurate pathology tests,
            home sample collection, health packages and fast digital reports
            with NABL quality standards.
          </p>

          {/* Buttons */}

          <div className="hero-buttons">

            <Link to="/appointment" className="primary-btn">
              Book Appointment
            </Link>

            <a href="#packages" className="secondary-btn">
              View Packages
              <FaArrowRight />
            </a>

          </div>

          {/* Features */}

          <div className="hero-features">

            <div>
              <FaCheckCircle />
              NABL Certified
            </div>

            <div>
              <FaCheckCircle />
              Home Collection
            </div>

            <div>
              <FaCheckCircle />
              Same Day Reports
            </div>

          </div>

        </motion.div>

        {/* RIGHT SIDE */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="badge badge1">
            NABL Certified
          </div>

          <div className="badge badge2">
            24×7 Reports
          </div>

          <img
            src={doctor}
            alt="Doctor"
            className="doctor-image"
          />

          <div className="floating-card">

            <FaMapMarkerAlt className="floating-icon" />

            <div>
              <h4>Home Sample Collection</h4>
              <p>Available Across City</p>
            </div>

          </div>

          <div className="stats-card">

            <div className="stat-box">
              <h2>5000+</h2>
              <span>Happy Patients</span>
            </div>

            <div className="stat-box">
              <h2>99%</h2>
              <span>Accuracy</span>
            </div>

            <div className="stat-box">
              <h2>150+</h2>
              <span>Lab Tests</span>
            </div>

          </div>

        </motion.div>

      </div>

      {/* Bottom Contact */}

      <div className="hero-bottom-bar">

        <div>
          <FaPhoneAlt />
          <span>+91 73853 46634</span>
        </div>

        <div>
          <FaMapMarkerAlt />
          <span>Microcare Diagnostic Lab</span>
        </div>

      </div>

      {/* Scroll */}

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <FaChevronDown />
      </div>

    </section>
  );
}

export default Hero;