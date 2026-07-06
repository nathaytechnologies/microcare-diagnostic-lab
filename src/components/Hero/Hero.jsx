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

import "./Hero.css";
import doctor from "../../assets/images/doctor.png";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background Shapes */}

      <div className="hero-circle circle1"></div>
      <div className="hero-circle circle2"></div>

      <div className="hero-container">

        {/* ===========================
            LEFT CONTENT
        =========================== */}

        <motion.div
          className="hero-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <span className="hero-tag">
            <FaFlask />
            Trusted Diagnostic Laboratory
          </span>

          <h1>
            Accurate
            <span> Diagnostics </span>
            <br />
            For Better Healthcare
          </h1>

          <p>
            Microcare Diagnostic Lab provides high-quality pathology
            testing with accurate reports, experienced professionals,
            home sample collection and affordable health packages for
            your family.
          </p>

          {/* Buttons */}

          <div className="hero-buttons">

            <Link
              to="/appointment"
              className="primary-btn"
            >
              Book Appointment
            </Link>

            <a
              href="#packages"
              className="secondary-btn"
            >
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

        {/* RIGHT SECTION STARTS IN PART 2 */}
                {/* ===========================
            RIGHT CONTENT
        =========================== */}

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >

          {/* Doctor Image */}

          <img
            src={doctor}
            alt="Microcare Diagnostic Lab Doctor"
            className="doctor-image"
          />

          {/* Floating Badge 1 */}

          <div className="badge badge1">
            ✔ NABL Certified
          </div>

          {/* Floating Badge 2 */}

          <div className="badge badge2">
            ⭐ 24×7 Digital Reports
          </div>

          {/* Statistics Card */}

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

          {/* Floating Information Card */}

          <div className="floating-card">

            <FaMapMarkerAlt className="floating-icon" />

            <div>

              <h4>Home Sample Collection</h4>

              <p>
                Available Across City
              </p>

            </div>

          </div>

        </motion.div>

      </div>
            {/* ===========================
          BOTTOM CONTACT BAR
      =========================== */}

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

      {/* ===========================
          SCROLL INDICATOR
      =========================== */}

      <div className="scroll-indicator">

        <span>Scroll Down</span>

        <FaChevronDown />

      </div>

    </section>
  );
}

export default Hero;