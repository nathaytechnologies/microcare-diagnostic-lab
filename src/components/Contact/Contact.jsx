import "./Contact.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-info">

          <span className="section-tag">
            CONTACT US
          </span>

          <h2>
            Get In Touch
          </h2>

          <p>
            Have questions or want to book a health checkup?
            Contact Microcare Diagnostic Lab today.
          </p>

          <div className="info-box">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 7385346634</p>
            </div>
          </div>

          <div className="info-box">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>info@microcarelab.com</p>
            </div>
          </div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <div>
              <h4>Address</h4>
              <p>Your Lab Address, City, Maharashtra</p>
            </div>
          </div>

          <div className="info-box">
            <FaClock />
            <div>
              <h4>Working Hours</h4>
              <p>Mon - Sun : 7:00 AM - 9:00 PM</p>
            </div>
          </div>

        </div>

        {/* Right Side */}

        <div className="contact-form">

          <form>

            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <select>
              <option>Select Test</option>
              <option>Blood Test</option>
              <option>CBC</option>
              <option>Diabetes</option>
              <option>Full Body Checkup</option>
            </select>

            <textarea
              rows="5"
              placeholder="Message"
            ></textarea>

            <button type="submit">
              Book Appointment
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;