import "./CTA.css";

function CTA() {
  return (
    <section className="cta">

      <div className="cta-overlay"></div>

      <div className="cta-content">

        <span>MICROCARE DIAGNOSTIC LAB</span>

        <h2>
          Book Your Health Checkup Today
        </h2>

        <p>
          Experience accurate diagnostics, fast reports and trusted healthcare
          services with our advanced laboratory.
        </p>

        <div className="cta-buttons">

          <a href="#contact" className="btn-primary">
            Book Appointment
          </a>

          <a href="tel:+919999999999" className="btn-secondary">
            Call Now
          </a>

        </div>

      </div>

    </section>
  );
}

export default CTA;