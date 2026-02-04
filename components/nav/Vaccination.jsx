import React, { useState, useRef, useEffect } from "react";
import "./Vaccination.css";
import { useDispatch } from "react-redux";
import { addVaccinationBooking } from "../../redexx/vaccinationSlice";
import Swal from "sweetalert2";

/* ===== CONTENT SECTIONS DATA ===== */
const vaccinationSections = [
  {
    title: "𝐏𝐮𝐩𝐩𝐲 𝐕𝐚𝐜𝐜𝐢𝐧𝐚𝐭𝐢𝐨𝐧 ",
    text:
      "𝑬𝒂𝒓𝒍𝒚 𝒗𝒂𝒄𝒄𝒊𝒏𝒂𝒕𝒊𝒐𝒏 𝒉𝒆𝒍𝒑𝒔 𝒑𝒖𝒑𝒑𝒊𝒆𝒔 𝒅𝒆𝒗𝒆𝒍𝒐𝒑 𝒔𝒕𝒓𝒐𝒏𝒈 𝒊𝒎𝒎𝒖𝒏𝒊𝒕𝒚 𝒂𝒏𝒅 𝒑𝒓𝒐𝒕𝒆𝒄𝒕𝒔 𝒕𝒉𝒆𝒎 𝒇𝒓𝒐𝒎 𝒅𝒂𝒏𝒈𝒆𝒓𝒐𝒖𝒔 𝒗𝒊𝒓𝒂𝒍 𝒊𝒏𝒇𝒆𝒄𝒕𝒊𝒐𝒏𝒔 𝒅𝒖𝒓𝒊𝒏𝒈 𝒈𝒓𝒐𝒘𝒕𝒉.",
    image:
      "https://i.pinimg.com/1200x/35/a4/61/35a461a3ce1b0e2b4e7fc31a2328ff32.jpg",
    bg: "bg-peach",
  },
  {
    title: "𝐀𝐝𝐮𝐥𝐭 𝐃𝐨𝐠",
    text:
      "𝑹𝒆𝒈𝒖𝒍𝒂𝒓 𝒃𝒐𝒐𝒔𝒕𝒆𝒓 𝒗𝒂𝒄𝒄𝒊𝒏𝒂𝒕𝒊𝒐𝒏𝒔 𝒌𝒆𝒆𝒑 𝒂𝒅𝒖𝒍𝒕 𝒅𝒐𝒈𝒔 𝒑𝒓𝒐𝒕𝒆𝒄𝒕𝒆𝒅 𝒇𝒓𝒐𝒎 𝒓𝒂𝒃𝒊𝒆𝒔, 𝒑𝒂𝒓𝒗𝒐𝒗𝒊𝒓𝒖𝒔, 𝒂𝒏𝒅 𝒐𝒕𝒉𝒆𝒓 𝒍𝒊𝒇𝒆-𝒕𝒉𝒓𝒆𝒂𝒕𝒆𝒏𝒊𝒏𝒈 𝒅𝒊𝒔𝒆𝒂𝒔𝒆𝒔.",
    image:
      "https://i.pinimg.com/1200x/06/2c/dc/062cdcb57e1949d1025477fdb7eb6dc3.jpg",
    bg: "bg-yellow",
  },
  {
    title: "𝐊𝐢𝐭𝐭𝐞𝐧 𝐈𝐦𝐦𝐮𝐧𝐢𝐳𝐚𝐭𝐢𝐨𝐧",
    text:
      "𝑽𝒂𝒄𝒄𝒊𝒏𝒂𝒕𝒊𝒏𝒈 𝒌𝒊𝒕𝒕𝒆𝒏𝒔 𝒂𝒕 𝒕𝒉𝒆 𝒓𝒊𝒈𝒉𝒕 𝒕𝒊𝒎𝒆 𝒆𝒏𝒔𝒖𝒓𝒆𝒔 𝒂 𝒉𝒆𝒂𝒍𝒕𝒉𝒚 𝒊𝒎𝒎𝒖𝒏𝒆 𝒔𝒚𝒔𝒕𝒆𝒎 𝒂𝒏𝒅 𝒑𝒓𝒆𝒗𝒆𝒏𝒕𝒔 𝒔𝒆𝒓𝒊𝒐𝒖𝒔 𝒊𝒏𝒇𝒆𝒄𝒕𝒊𝒐𝒏𝒔 𝒆𝒂𝒓𝒍𝒚 𝒊𝒏 𝒍𝒊𝒇𝒆.",
    image:
      "https://i.pinimg.com/1200x/8f/ae/ae/8faeae13998baad13d159b3c75419ec3.jpg",
    bg: "bg-lavender",
  },
  {
    title: "𝐀𝐝𝐮𝐥𝐭 𝐂𝐚𝐭 𝐖𝐞𝐥𝐥𝐧𝐞𝐬𝐬",
    text:
      "𝑨𝒏𝒏𝒖𝒂𝒍 𝒗𝒂𝒄𝒄𝒊𝒏𝒂𝒕𝒊𝒐𝒏𝒔 𝒇𝒐𝒓 𝒂𝒅𝒖𝒍𝒕 𝒄𝒂𝒕𝒔 𝒊𝒎𝒑𝒓𝒐𝒗𝒆 𝒊𝒎𝒎𝒖𝒏𝒊𝒕𝒚, 𝒑𝒓𝒆𝒗𝒆𝒏𝒕 𝒗𝒊𝒓𝒂𝒍 𝒅𝒊𝒔𝒆𝒂𝒔𝒆𝒔, 𝒂𝒏𝒅 𝒔𝒖𝒑𝒑𝒐𝒓𝒕 𝒍𝒐𝒏𝒈-𝒕𝒆𝒓𝒎 𝒉𝒆𝒂𝒍𝒕𝒉.",
    image:
      "https://i.pinimg.com/736x/d4/87/60/d487603c9eb2b66db2e4271255a7d403.jpg",
    bg: "bg-white",
  },
];

const Vaccination = () => {
  const dispatch = useDispatch();
  const formRef = useRef(null);

  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    petName: "",
    petType: "",
    petAge: "",
    date: "",
    time: "",
  });

  // ================= SCROLL ANIMATION =================
  useEffect(() => {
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
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addVaccinationBooking({
        serviceType: "Vaccination",
        ...formData,
        bookedAt: new Date().toLocaleString(),
      })
    );

    Swal.fire({
      icon: "success",
      title: "Booking Confirmed",
      text: "Waiting for your pet 🐾",
      confirmButtonText: "OK",
      confirmButtonColor: "#B99CFF",
      allowOutsideClick: false,
    });

    formRef.current.reset();
  };

  return (
    <>
      {/* ================= CONTENT + IMAGE SECTIONS ================= */}
      <div className="vaccination-wrapper">
        {vaccinationSections.map((item, index) => (
          <section
            key={index}
            className={`vaccination-section scroll-animate ${item.bg} ${index % 2 !== 0 ? "reverse" : ""
              } ${index === 0 ? "puppy" : ""}`}
          >
            {/* TEXT */}
            <div className="vaccination-text scroll-animate">
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>

            {/* IMAGE */}
            <div className="vaccination-image float scroll-animate image">
              <img src={item.image} alt={item.title} />
            </div>

            <span className="paw-watermark scroll-animate">🐾</span>
          </section>
        ))}
      </div>

      {/* ================= VACCINATION SCHEDULE ================= */}
      <div className="vaccine-circles scroll-animate">
        {/* ========== DOG ========== */}
        <div className="circle-block">
          <h2>𝗗𝗢𝗚 𝗩𝗔𝗖𝗖𝗜𝗡𝗔𝗧𝗜𝗢𝗡 𝗦𝗖𝗛𝗘𝗗𝗨𝗟𝗘</h2>

          <div className="circle">
            <div className="segment seg1">
              <span>6–8 🇼🇪🇪🇰🇸<br />🇩🇦🇵<br />🇧🇴🇷🇩🇪🇹🇪🇱🇱🇦</span>
            </div>
            <div className="segment seg2">
              <span>10–12 🇼🇪🇪🇰🇸<br />🇩🇦🇵<br />🇱🇪🇵🇹🇴🇸🇵🇮🇷🇴🇸🇮🇸</span>
            </div>
            <div className="segment seg3">
              <span>14–16 🇼🇪🇪🇰🇸<br />🇩🇦🇵<br />🇷🇦🇧🇮🇪🇸</span>
            </div>
            <div className="segment seg4">
              <span>🇦🇳🇳🇺🇦🇱<br />🇦🇳🇳🇺🇦🇱<br />🇻🇦🇨🇨🇮🇳🇪🇸</span>
            </div>

            <img
              src="https://i.pinimg.com/1200x/26/bd/7d/26bd7d6b3c02a180b43ad098395f6321.jpg"
              className="center-img"
              alt="dog"
            />
          </div>
        </div>

        {/* ========== CAT ========== */}
        <div className="circle-block">
          <h2>𝗖𝗔𝗧 𝗩𝗔𝗖𝗖𝗜𝗡𝗔𝗧𝗜𝗢𝗡 𝗦𝗖𝗛𝗘𝗗𝗨𝗟𝗘</h2>

          <div className="circle">
            <div className="segment seg1">
              <span>6–8 🇼🇪🇪🇰🇸<br />FVRCP</span>
            </div>
            <div className="segment seg2">
              <span>10–12 🇼🇪🇪🇰🇸<br />FVRCP</span>
            </div>
            <div className="segment seg3">
              <span>14–16 🇼🇪🇪🇰🇸<br />Rabies</span>
            </div>
            <div className="segment seg4">
              <span>🇦🇳🇳🇺🇦🇱<br />🇦🇳🇳🇺🇦🇱<br />🇻🇦🇨🇨🇮🇳🇪🇸</span>
            </div>

            <img
              src="https://i.pinimg.com/1200x/d1/75/1d/d1751da7208ec1d1aa235181ba7202e1.jpg"
              className="center-img"
              alt="cat"
            />
          </div>
        </div>
      </div>

      {/* ================= BOOKING SECTION ================= */}
      <div className="appointment-wrapper scroll-animate">
        <div className="appointment-container">
          {/* LEFT CONTENT */}
          <div className="appointment-left scroll-animate">
            <h2>Vaccination Booking</h2>
            <p>
              Schedule your pet’s vaccination easily and securely.
              Choose your preferred date and let us take care of your pet’s health.
            </p>

            <button className="left-book-btn">Book Now →</button>
          </div>

          {/* RIGHT FORM */}
          <div className="appointment-right scroll-animate">
            <h3>Book an Appointment</h3>

            <form
              className="appointment-form scroll-animate"
              onSubmit={handleSubmit}
              ref={formRef}
            >
              <input
                type="text"
                name="petName"
                placeholder="Your Name"
                onChange={handleChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Mobile Number"
                onChange={handleChange}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                onChange={handleChange}
                required
              />



              <select
                name="petType"
                onChange={handleChange}
                required
              >
                <option value="">Select Pet</option>
                <option>Dog</option>
                <option>Cat</option>
              </select>


              <input
                type="date"
                name="date"
                onChange={handleChange}
                required
              />




              <button type="submit" className="book-now-btn">
                Book Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Vaccination;
