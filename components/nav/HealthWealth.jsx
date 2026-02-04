import React from "react";
import "./HealtWealth.css";
import { useNavigate } from "react-router-dom";

/* ================= TOP HEALTH & WEALTH BOX DATA ================= */

const healthWealthData = [
  {
    id: 1,
    title: "Vaccination",
    desc: "Core & booster vaccines for pets",
    icon: "💉",
    target: "vaccination",
  },
  {
    id: 2,
    title: "Health Checkup",
    desc: "Routine health examination",
    icon: "🩺",
    target: "healthcheckup",
  },
  {
    id: 3,
    title: "Surgery",
    desc: "Minor & major pet surgeries",
    icon: "🏥",
    target: "surgery",
  },
  {
    id: 4,
    title: "Deworming",
    desc: "Protection from internal parasites",
    icon: "🪱",
    target: "deworming",
  },
];

/* ================= VACCINATION CARDS ================= */

const vaccinationCards = [
  {
    title: "Puppy Vaccination",
    pet: "Dog",
    image:
      "https://i.pinimg.com/736x/4e/7d/fa/4e7dfa6d69c6999713df8d516b278ea3.jpg",
    details: [
      "Starts at 6–8 weeks of age",
      "DHPPi protects against viral diseases",
      "Parvovirus vaccine is mandatory",
      "Rabies vaccination required",
      "Booster every 3–4 weeks",
    ],
  },
  {
    title: "Dog Vaccination",
    pet: "Dog",
    image:
      "https://i.pinimg.com/736x/1f/44/a1/1f44a1ffcc5bc6af6422eb84a530c063.jpg",
    details: [
      "Annual DHPP booster",
      "Rabies booster every 1–3 years",
      "Leptospirosis yearly",
      "Kennel cough if boarding",
    ],
  },
  {
    title: "Kitten Vaccination",
    pet: "Cat",
    image:
      "https://i.pinimg.com/736x/bc/ef/20/bcef2017f4a8db83d1eb13d5067b60dc.jpg",
    details: [
      "Starts at 6–8 weeks",
      "FVRCP protects against flu",
      "Panleukopenia is life-threatening",
      "Rabies recommended",
      "FeLV for outdoor kittens",
    ],
  },
  {
    title: "Cat Vaccination",
    pet: "Cat",
    image:
      "https://i.pinimg.com/736x/b2/2f/26/b22f26866571daecccf440268d9b70e1.jpg",
    details: [
      "Annual FVRCP booster",
      "Rabies booster",
      "Parasite control injections",
      "Improves immunity & lifespan",
    ],
  },
];

/* ================= HEALTH CHECKUP ================= */

const healthCheckupCards = [
  {
    title: "Puppy Health Checkup",
    pet: "Dog",
    image:
      "https://i.pinimg.com/1200x/1b/f8/de/1bf8de1352b6e00628813deedaa61e62.jpg",
    details: [
      "Growth & weight monitoring",
      "Deworming check",
      "Skin & coat examination",
      "Digestive health review",
      "Early disease detection",
    ],
  },
  {
    title: "Adult Dog Health Checkup",
    pet: "Dog",
    image:
      "https://i.pinimg.com/736x/fa/78/cf/fa78cf0d2bd6244b72f30d1d4bb26ab4.jpg",
    details: [
      "General physical examination",
      "Dental health check",
      "Heart & lung assessment",
      "Parasite control review",
      "Diet & lifestyle advice",
    ],
  },
  {
    title: "Kitten Health Checkup",
    pet: "Cat",
    image:
      "https://i.pinimg.com/736x/d6/e8/03/d6e8036abe50e30cbbdb22cddc841c31.jpg",
    details: [
      "Weight & growth check",
      "Eye & ear examination",
      "Digestive health",
      "Parasite screening",
      "Immunity assessment",
    ],
  },
  {
    title: "Adult Cat Health Checkup",
    pet: "Cat",
    image:
      "https://i.pinimg.com/736x/72/f6/f0/72f6f028a417ab832009e73c9b546386.jpg",
    details: [
      "Full body examination",
      "Dental & gum check",
      "Kidney & liver health",
      "Fur & skin analysis",
      "Behavior assessment",
    ],
  },
];

/* ================= SURGERY ================= */

const surgeryCards = [
  {
    title: "Dog Surgery",
    pet: "Dog",
    image:
      "https://i.pinimg.com/736x/84/dc/02/84dc026719e46d6c81ec640554bea55a.jpg",
    details: [
      "Minor & major surgeries",
      "Spaying & neutering",
      "Injury treatment",
      "Post-surgery care",
      "Experienced veterinarians",
    ],
  },
  {
    title: "Cat Surgery",
    pet: "Cat",
    image:
      "https://i.pinimg.com/1200x/99/74/f0/9974f022598c393f68479bcb39efd4e5.jpg",
    details: [
      "Safe anesthesia",
      "Spay & neuter procedures",
      "Wound treatment",
      "Post-operative monitoring",
      "Pain management",
    ],
  },
];

/* ================= DEWORMING ================= */

const dewormingCards = [
  {
    title: "Puppy Deworming",
    image:
      "https://i.pinimg.com/1200x/50/fe/00/50fe00e8c5efc1c14646f31e1d3a93b5.jpg",
    details: [
      "Starts at 2 weeks of age",
      "Removes intestinal worms",
      "Improves growth & immunity",
      "Repeat every 2 weeks initially",
      "Doctor recommended dosage",
    ],
  },
  {
    title: "Adult Dog Deworming",
    image:
      "https://i.pinimg.com/1200x/78/20/d6/7820d6cd6ae9d1c1d988e09f6428a60c.jpg",
    details: [
      "Every 3–6 months",
      "Controls round & hook worms",
      "Prevents weight loss",
      "Improves digestion",
    ],
  },
  {
    title: "Kitten Deworming",
    image:
      "https://i.pinimg.com/1200x/65/5e/e5/655ee5d9913ebb86e3ebc790e3db6af2.jpg",
    details: [
      "Starts at 2–3 weeks",
      "Essential for healthy growth",
      "Prevents anemia",
      "Safe pediatric medicines",
    ],
  },
  {
    title: "Adult Cat Deworming",
    image:
      "https://i.pinimg.com/1200x/b6/68/1e/b6681e641f45547daadf502bb8c545aa.jpg",
    details: [
      "Every 3–6 months",
      "Controls intestinal parasites",
      "Improves coat & appetite",
      "Vet recommended treatment",
    ],
  },
];

/* ================= COMPONENT ================= */

const HealthWealth = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* ================= TOP SECTION ================= */}
      <div className="health-container">

        <div className="card-grid">
          {healthWealthData.map((item) => (
            <div
              key={item.id}
              className="health-card"
              style={{ cursor: "pointer" }}
              onClick={() => {
                const section = document.getElementById(item.target);
                section?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <div className="card-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= VACCINATION ================= */}
      <div id="vaccination" className="vaccination-section">
        <div className="vaccination-header">
          <h2 className="section-title">💉 Vaccination</h2>
          <button
            className="vaccination-btn"
            onClick={() => navigate("/vaccination")}
          >
            Vaccination Booking
          </button>
        </div>

        <div className="vaccination-card-grid">
          {vaccinationCards.map((card, i) => (
            <div className="vaccination-card" key={i}>
              <img src={card.image} alt={card.title} />
              <div className="card-body">
                <h3>{card.title}</h3>
                <p className="pet-type">{card.pet}</p>
                <ul>
                  {card.details.map((d, j) => (
                    <li key={j}>🐾 {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= HEALTH CHECKUP ================= */}
      <div id="healthcheckup" className="vaccination-section">
        <div className="vaccination-header">
          <h2 className="section-title">🩺 Health Checkup</h2>
          <button onClick={() => navigate("/healthcheckup")}>
            Health Checkup Booking
          </button>
        </div>

        <div className="vaccination-card-grid">
          {healthCheckupCards.map((card, i) => (
            <div className="vaccination-card" key={i}>
              <img src={card.image} alt={card.title} />
              <div className="card-body">
                <h3>{card.title}</h3>
                <p className="pet-type">{card.pet}</p>
                <ul>
                  {card.details.map((d, j) => (
                    <li key={j}>🐾 {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
{/* ================= SURGERY ================= */}
      <div id="surgery" className="vaccination-section">
        <div className="vaccination-header">
          <h2 className="section-title">🏥 Surgery</h2>
          <button onClick={() => navigate("/surgery")}>More Details</button>
        </div>

        <div className="vaccination-card-grid">
          {surgeryCards.map((card, i) => (
            <div className="vaccination-card" key={i}>
              <img src={card.image} alt={card.title} />
              <div className="card-body">
                <h3>{card.title}</h3>
                <p className="pet-type">{card.pet}</p>
                <ul>
                  {card.details.map((d, j) => (
                    <li key={j}>🐾 {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ================= DEWORMING ================= */}
      <div id="deworming" className="vaccination-section">
        <div className="vaccination-header">
          <h2 className="section-title">🪱 Deworming</h2>
          <button onClick={() => navigate("/deworming")}>More About</button>
        </div>

        <div className="vaccination-card-grid">
          {dewormingCards.map((card, i) => (
            <div className="vaccination-card" key={i}>
              <img src={card.image} alt={card.title} />
              <div className="card-body">
                <h3>{card.title}</h3>
                <ul>
                  {card.details.map((d, j) => (
                    <li key={j}>🐾 {d}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HealthWealth;





  // { title: "Grooming", icon: "✂️", target: "grooming" },

  // { title: "Vaccination", icon: "💉", path: "/vaccination", buttonText: "Book Now" },
  // { title: "Surgery", icon: "🏥", path: "/surgery", buttonText: "More About" },
  // { title: "Health Check", icon: "❤️", path: "/healthcheckup", buttonText: "Book Now" },
  // { title: "Deworming", icon: "🪱", path: "/deworming", buttonText: "More About" },


