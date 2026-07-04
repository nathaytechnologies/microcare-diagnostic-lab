import { CountUp } from "react-countup";
import "./Stats.css";
import {
  FaUserFriends,
  FaFlask,
  FaAward,
  FaClock,
} from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaUserFriends />,
      number: "5000+",
      title: "Happy Patients",
    },
    {
      icon: <FaFlask />,
      number: "150+",
      title: "Lab Tests",
    },
    {
      icon: <FaAward />,
      number: "99%",
      title: "Accuracy",
    },
    {
      icon: <FaClock />,
      number: "24×7",
      title: "Support",
    },
  ];

  return (
    <section className="stats">
      <div className="container stats-container">
        {stats.map((item, index) => (
          <div className="stat-card" key={index}>
            <div className="stat-icon">
              {item.icon}
            </div>

            <h2>{item.number}</h2>

            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;