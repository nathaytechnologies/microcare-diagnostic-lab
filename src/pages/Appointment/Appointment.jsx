import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaClock,
  FaMapMarkerAlt,
  FaUserMd,
} from "react-icons/fa";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Appointment.css";

function Appointment() {
  const [form, setForm] = useState({
    fullName: "",
    mobile: "",
    email: "",
    age: "",
    gender: "",
    test: "",
    date: "",
    time: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.fullName ||
      !form.mobile ||
      !form.gender ||
      !form.test ||
      !form.date ||
      !form.time
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const text = `🩺 *New Appointment Request*

👤 Name: ${form.fullName}

📱 Mobile: ${form.mobile}

📧 Email: ${form.email}

🎂 Age: ${form.age}

🚻 Gender: ${form.gender}

🧪 Test: ${form.test}

📅 Appointment Date: ${form.date}

⏰ Preferred Time: ${form.time}

📝 Address / Message:
${form.message}`;

    const whatsappURL = `https://wa.me/917385346634?text=${encodeURIComponent(
      text
    )}`;

    window.open(whatsappURL, "_blank");

    setForm({
      fullName: "",
      mobile: "",
      email: "",
      age: "",
      gender: "",
      test: "",
      date: "",
      time: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <section className="appointment-page">
        <div className="appointment-container">

          {/* LEFT */}

          <motion.div
            className="appointment-left"
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="appointment-tag">
              BOOK YOUR TEST
            </span>

            <h1>
              Schedule Your
              <span> Appointment</span>
            </h1>

            <p>
              Book your pathology tests online in just a few clicks.
              Our healthcare experts will contact you shortly to
              confirm your appointment.
            </p>

            <div className="info-box">
              <FaPhoneAlt />
              <div>
                <h3>Call Us</h3>
                <p>+91 73853 46634</p>
              </div>
            </div>

            <div className="info-box">
              <FaClock />
              <div>
                <h3>Working Hours</h3>
                <p>Monday - Sunday | 7:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="info-box">
              <FaMapMarkerAlt />
              <div>
                <h3>Address</h3>
                <p>Microcare Diagnostic Lab</p>
              </div>
            </div>

            <div className="info-box">
              <FaUserMd />
              <div>
                <h3>Home Sample Collection</h3>
                <p>Available Across the City</p>
              </div>
            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            className="appointment-form"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2>Book Appointment</h2>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                required
              />

              <input
                type="tel"
                name="mobile"
                placeholder="Mobile Number"
                value={form.mobile}
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
              />

              <input
                type="number"
                name="age"
                placeholder="Age"
                value={form.age}
                onChange={handleChange}
              />
                            <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>

              <select
                name="test"
                value={form.test}
                onChange={handleChange}
                required
              >
                <option value="">Select Test</option>
                <option>Complete Blood Count (CBC)</option>
                <option>Blood Sugar</option>
                <option>Thyroid Profile</option>
                <option>Lipid Profile</option>
                <option>Vitamin D</option>
                <option>Vitamin B12</option>
                <option>Kidney Function Test</option>
                <option>Liver Function Test</option>
                <option>Urine Test</option>
                <option>Stool Examination</option>
                <option>Dengue Test</option>
                <option>Malaria Test</option>
                <option>COVID-19 Test</option>
              </select>

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
              />

              <input
                type="time"
                name="time"
                value={form.time}
                onChange={handleChange}
                required
              />

              <textarea
                name="message"
                rows="5"
                placeholder="Enter Your Address / Additional Message"
                value={form.message}
                onChange={handleChange}
              />

              <button
                type="submit"
                className="appointment-btn"
              >
                Book Appointment
              </button>

            </form>

          </motion.div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Appointment;