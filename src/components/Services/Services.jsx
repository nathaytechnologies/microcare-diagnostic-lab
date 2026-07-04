import "./Services.css";
import {
  FaFlask,
  FaMicroscope,
  FaTruckMedical,
  FaVial,
} from "react-icons/fa6";
import { FaHeartbeat, FaUserMd } from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaFlask />,
      title: "Pathology Tests",
      description:
        "Comprehensive blood, urine and diagnostic tests with accurate reports.",
    },
    {
      icon: <FaMicroscope />,
      title: "Advanced Laboratory",
      description:
        "Modern laboratory equipped with advanced diagnostic technology.",
    },
    {
      icon: <FaHeartbeat />,
      title: "Health Checkups",
      description:
        "Complete preventive health packages for individuals and families.",
    },
    {
      icon: <FaTruckMedical />,
      title: "Home Sample Collection",
      description:
        "Convenient home sample collection with trained professionals.",
    },
    {
      icon: <FaUserMd />,
      title: "Expert Pathologists",
      description:
        "Experienced doctors and certified lab professionals for quality care.",
    },
    {
      icon: <FaVial />,
      title: "Fast Digital Reports",
      description:
        "Receive secure online reports with quick turnaround time.",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">

        <div className="section-header">
          <span className="section-tag">OUR SERVICES</span>

          <h2>Comprehensive Diagnostic Services</h2>

          <p>
            Microcare Diagnostic Lab provides reliable, affordable and
            high-quality pathology services with advanced technology.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>

              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Services;