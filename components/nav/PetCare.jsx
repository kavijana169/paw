import React , { useState , useEffect }from "react";

import { useNavigate } from "react-router-dom";
import "./Petcarebooking.css";

const PetcareBooking = () => {
   const navigate = useNavigate();

   useEffect(() => {
  const reveals = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    reveals.forEach((el) => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 100) {
        el.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  return () => window.removeEventListener("scroll", revealOnScroll);
}, []);



  return (
    <div className="petcare-main reveal">

      {/* LEFT SIDE */}
      <div className="petcare-left">
        <h1>
          Your Pet 🐶 <br /> Wellness Care
        </h1>

        <p className="desc">
          Before you bring home your pet, be sure you're ready
          to take care of it properly.
        </p>

        <div className="action-row">
          <button className="service-btn"  onClick={() => navigate("/petcarebooking")}>Our Services</button>
          <span className="call-text">📞 +9988776655 </span>
        </div>

        {/* PET CARDS */}
        <div className="pet-list">
          <div className="pet-card yellow">
            <img src="https://i.pinimg.com/736x/b6/e8/8c/b6e88c72c349f05e4b60c94e90340d19.jpg" alt="Siamese cat" />
            <h4>Puppy</h4>
           
          </div>

          <div className="pet-card pink">
            <img src="https://i.pinimg.com/736x/31/bb/6d/31bb6d05430afc60e73c5d1a1323d158.jpg" alt="French Bulldog" />
            <h4>Dog</h4>
          
          </div>

        </div>
        <br />
        <div className="pet-list">
          <div className="pet-card yellow">
            <img src="https://i.pinimg.com/736x/41/cd/24/41cd247d675b8a25502e54df4fb5106b.jpg" alt="Siamese cat" />
            <h4>Kitten</h4>
           
          </div>

          <div className="pet-card pink">
            <img src="https://i.pinimg.com/1200x/24/dc/13/24dc1385e53487dcfe064ef01ec1865c.jpg" alt="French Bulldog" />
            <h4>Cat</h4>
          
          </div>

        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="petcare-right">
        <div className="big-img">
          <img src="https://i.pinimg.com/1200x/27/b5/7e/27b57ebc627c2b1642fc01d3c2fd2d82.jpg" alt="Pet Care" />
        </div>

        {/* small round images */}
        <img className="mini-img top" src="https://i.pinimg.com/736x/ae/10/d4/ae10d4665acd6cc2bd2275cc5b69d53c.jpg" alt="" />
        <img className="mini-img mid" src="https://i.pinimg.com/736x/50/17/a2/5017a2ebbeff79041706816c07375575.jpg" alt="" />

      
      </div>




    </div>
  );
};

export default PetcareBooking;
