import React from "react";
import "./PawzyClinic.css";
import { useNavigate } from "react-router-dom";

const services = [
  { title: "𝖵𝖺𝖼𝖼𝗂𝗇𝖺𝗍𝗂𝗈𝗇", icon: "💉", path: "/vaccination", type: "book" },
  { title: "𝖲𝗎𝗋𝗀𝖾𝗋𝗒", icon: "🏥", path: "/surgerypage", type: "more" },
  { title: "𝖧𝖾𝖺𝗅𝗍𝗁 𝖢𝗁𝖾𝖼𝗄", icon: "❤️", path: "/healthcheckup", type: "book" },
  { title: "𝖣𝖾𝗐𝗈𝗋𝗆𝗂𝗇𝗀", icon: "🪱", path: "/deworming", type: "more" },
];

const staff = [
  {
    name: "𝖣𝗋. 𝖩𝗎𝗅𝗂𝖾 𝖦𝗋𝗂𝖽𝖾𝗋",
    role: "𝘝𝘦𝘵𝘦𝘳𝘪𝘯𝘢𝘳𝘪𝘢𝘯",
    image: "https://i.pinimg.com/736x/c9/e0/b5/c9e0b5e45aad1de8e27b25ec6ce3cd27.jpg",
  },
  {
    name: "𝖣𝗋. 𝖬𝖾𝗀𝖺𝗇 𝖱𝗂𝗅𝖾𝗒",
    role: "𝘚𝘶𝘳𝘨𝘦𝘰𝘯",
    image: "https://i.pinimg.com/736x/8c/e7/65/8ce765a45ab06ee3dc9676eafca250be.jpg",
  },
  {
    name: "𝖣𝗋. 𝖠𝗇𝗍𝗁𝗈𝗇𝗒 𝖦𝗋𝗂𝖽𝖾𝗋",
    role: "𝘏𝘦𝘢𝘭𝘵𝘩 𝘊𝘩𝘦𝘤𝘬𝘶𝘱",
    image: "https://i.pinimg.com/1200x/52/91/09/5291095373832931e2b123b999a8beb4.jpg",
  },
  {
    name: "𝖣𝗋. 𝖲𝗍𝖾𝗉𝗁𝖺𝗇𝗂𝖾 𝖡𝗅𝗎𝖿𝖿",
    role: "𝘗𝘦𝘵 𝘚𝘱𝘦𝘤𝘪𝘢𝘭𝘪𝘴𝘵",
    image: "https://i.pinimg.com/736x/66/98/0e/66980e2e41a1e581aad089a9e7bff023.jpg",
  },
];

const PawzyClinic = () => {
  const navigate = useNavigate();

  React.useEffect(() => {
  const elements = document.querySelectorAll(".scroll-animate");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((el) => observer.observe(el));
}, []);


  return (
    <div className="clinic-container">

      {/* HERO */}
      <section className="clinic-hero scroll-animate">
        <div className="hero-text scroll-animate">
          <h1>𝙿𝚊𝚠𝚣𝚢 𝙲𝚕𝚒𝚗𝚒𝚌</h1>
          <p>𝚆𝚎 𝚝𝚊𝚔𝚎 𝚌𝚊𝚛𝚎 𝚘𝚏 𝚢𝚘𝚞𝚛 𝚙𝚎𝚝𝚜 𝚠𝚒𝚝𝚑 𝚎𝚡𝚙𝚎𝚛𝚝𝚜</p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="clinic-services scroll-animate">
        <h2>𝐎𝐮𝐫 𝐒𝐞𝐫𝐯𝐢𝐜𝐞</h2>

        <div className="service-grid">
          {services.map((item, index) => (
            <div key={index} className="service-item">
              <span  id='si' className="service-icon">{item.icon}</span>
              <h4>{item.title}</h4>

              <button
                className={item.type === "book" ? "book-btn" : "more-btn"}
                onClick={() => navigate(item.path)}
              >
                {item.type === "book" ? "𝐁𝐨𝐨𝐤 𝐍𝐨𝐰" : "ᴍᴏʀᴇ ᴀʙᴏᴜᴛ"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* STAFF */}
      <section className="clinic-staff ">
        <h2>𝐎𝐮𝐫 𝐃𝐨𝐜𝐭𝐨𝐫𝐬</h2>

        <div className="staff-grid scroll-animate ">
          {staff.map((member, index) => (
            <div key={index} className="staff-card ">
              <div className="staff-img-wrapper  image">
                <img src={member.image} alt={member.name} />
              </div>
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default PawzyClinic;
