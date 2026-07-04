import "./Packages.css";
import { FaCheckCircle } from "react-icons/fa";

const packages = [
  {
    title: "Basic Health Check",
    price: "₹499",
    tests: [
      "CBC",
      "Blood Sugar",
      "Urine Routine",
      "Blood Group",
    ],
  },
  {
    title: "Full Body Checkup",
    price: "₹1499",
    featured: true,
    tests: [
      "70+ Tests",
      "Liver Profile",
      "Kidney Profile",
      "Thyroid",
      "Diabetes",
    ],
  },
  {
    title: "Executive Package",
    price: "₹2499",
    tests: [
      "100+ Tests",
      "Vitamin D",
      "Vitamin B12",
      "Heart Profile",
      "Doctor Consultation",
    ],
  },
];

function Packages() {
  return (
    <section className="packages" id="packages">

      <div className="container">

        <span className="section-tag">
          HEALTH PACKAGES
        </span>

        <h2>Affordable Health Checkup Packages</h2>

        <p className="section-description">
          Choose the right health package according to your healthcare needs.
        </p>

        <div className="packages-grid">

          {packages.map((pkg, index) => (
            <div
              key={index}
              className={`package-card ${pkg.featured ? "featured" : ""}`}
            >
              {pkg.featured && (
                <div className="popular">
                  MOST POPULAR
                </div>
              )}

              <h3>{pkg.title}</h3>

              <h1>{pkg.price}</h1>

              <ul>
                {pkg.tests.map((test, i) => (
                  <li key={i}>
                    <FaCheckCircle />
                    {test}
                  </li>
                ))}
              </ul>

              <button>
                Book Now
              </button>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Packages;