import "./WhyChooseUs.css";
import {
  FaCheckCircle,
  FaUserMd,
  FaClock,
  FaHome,
  FaAward,
  FaMicroscope,
} from "react-icons/fa";

function WhyChooseUs() {
  return (
    <section className="why" id="why">
      <div className="why-container">

        <div className="why-left">

          <span className="section-tag">
            WHY CHOOSE US
          </span>

          <h2>
            Why Patients Trust
            <br />
            Microcare Diagnostic Lab
          </h2>

          <p>
            We combine advanced diagnostic technology with experienced
            healthcare professionals to provide fast, reliable and
            affordable laboratory services.
          </p>

          <div className="feature-list">

            <div className="feature-item">
              <FaMicroscope />
              <span>Modern Laboratory Equipment</span>
            </div>

            <div className="feature-item">
              <FaAward />
              <span>Highly Accurate Reports</span>
            </div>

            <div className="feature-item">
              <FaHome />
              <span>Home Sample Collection</span>
            </div>

            <div className="feature-item">
              <FaClock />
              <span>Quick Digital Reports</span>
            </div>

            <div className="feature-item">
              <FaUserMd />
              <span>Experienced Pathologists</span>
            </div>

            <div className="feature-item">
              <FaCheckCircle />
              <span>Affordable Health Packages</span>
            </div>

          </div>

        </div>

        <div className="why-right">

          <div className="stat-card">
            <h2>5000+</h2>
            <p>Happy Patients</p>
          </div>

          <div className="stat-card">
            <h2>99.9%</h2>
            <p>Testing Accuracy</p>
          </div>

          <div className="stat-card">
            <h2>24×7</h2>
            <p>Online Reports</p>
          </div>

          <div className="stat-card">
            <h2>10+</h2>
            <p>Years Experience</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;