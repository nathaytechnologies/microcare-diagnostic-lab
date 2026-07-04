import "./About.css";
import aboutImg from "../../assets/images/about.jpg";
import {
  FaCheckCircle,
  FaFlask,
  FaClock,
  FaAward,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-image">
          <img src={aboutImg} alt="Microcare Diagnostic Lab" />

          <div className="experience-card">
            <h2>10+</h2>
            <p>Years of Excellence</p>
          </div>
        </div>

        <div className="about-content">

          <span className="about-tag">
            ABOUT US
          </span>

          <h2>
            Trusted Diagnostic Laboratory for Accurate Healthcare
          </h2>

          <p>
            At Microcare Diagnostic Lab, we provide reliable and
            accurate diagnostic services using modern laboratory
            technology and experienced healthcare professionals.
          </p>

          <div className="features">

            <div className="feature">
              <FaCheckCircle />
              NABL Standard Quality Testing
            </div>

            <div className="feature">
              <FaFlask />
              Advanced Laboratory Equipment
            </div>

            <div className="feature">
              <FaClock />
              Fast & Accurate Digital Reports
            </div>

            <div className="feature">
              <FaAward />
              Experienced Pathologists
            </div>

          </div>

          <button className="about-btn">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
}

export default About;