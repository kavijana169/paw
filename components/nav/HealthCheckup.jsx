import React, { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addHealthCheckupBooking } from "../../redexx/healthCheckupSlice";
import Swal from "sweetalert2";
import "./HealthCheckup.css";

const HealthCheckup = () => {
  const dispatch = useDispatch();
  const bookingRef = useRef(null);

  const [formData, setFormData] = useState({
    ownerName: "",
    email: "",
    petType: "",
    petAge: "",
    date: "",
    time: "",
    problem: "",
  });

  /* SCROLL ANIMATION */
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

  const scrollToBooking = () => {
    bookingRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addHealthCheckupBooking({
        serviceType: "Health Checkup",
        ...formData,
        bookedAt: new Date().toLocaleString(),
      })
    );

    Swal.fire({
      title: "Booking Confirmed ✅",
      text: "Waiting for your pet 🐾",
      icon: "success",
      confirmButtonColor: "#6c4cff",
    });

    setFormData({
      ownerName: "",
      email: "",
      petType: "",
      petAge: "",
      date: "",
      time: "",
      problem: "",
    });
  };

  return (
    <div className="hc-page">

      {/* HERO */}
      <section className="hc-hero scroll-animate">
        <div className="hc-hero-left">
          <h1>
            Complete Health Checkup <br /> For Your Pet
          </h1>
          <p>
            Regular health checkups help detect issues early and keep your
            beloved pets healthy and happy.
          </p>
          <button id="book" onClick={scrollToBooking}>
            Book Appointment
          </button>
        </div>

        <div className="hc-hero-right">
          <img
            src="https://i.pinimg.com/1200x/24/55/c2/2455c2851bdca0483bc2850a636920c1.jpg"
            alt="pet"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section className="hc-services scroll-animate">
        <h2>Checkup Services</h2>

        <div className="hc-service-cards">
          {[
            {
              img: "https://i.pinimg.com/1200x/1d/d8/d6/1dd8d6c3cd4af6da286c32ac8149c8f8.jpg",
              title: "Puppy",
            },
            {
              img: "https://i.pinimg.com/736x/34/2a/81/342a816af1484041d6ef572e27279c30.jpg",
              title: "Adult Dog",
            },
            {
              img: "https://i.pinimg.com/1200x/57/b0/be/57b0be936e14f50392220f428527a02b.jpg",
              title: "Kitten",
            },
            {
              img: "https://i.pinimg.com/736x/37/03/bc/3703bc8b2890506d800795cd0368fadb.jpg",
              title: "Adult Cat",
            },
          ].map((item, i) => (
            <div className="hc-card scroll-animate" key={i}>
              <img src={item.img} alt={item.title} />
              <h4>{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* DETAILS */}
      <section className="hc-details">
        <div className="hc-details-content scroll-animate">

          <div className="hc-details-img oval-img scroll-animate image">
            <img
              src="https://i.pinimg.com/736x/70/9d/b3/709db37ac9b10108ec9f34c22beff0bd.jpg"
              alt="pets"
            />
          </div>

          <div className="hc-details-text scroll-animate">
            <h2>Why Health Checkups Matter?</h2>
            <ul>
              <li>✔ Early disease detection</li>
              <li>✔ Weight & nutrition monitoring</li>
              <li>✔ Dental & skin examination</li>
              <li>✔ Blood & heart health analysis</li>
            </ul>
          </div>

        </div>
      </section>

      {/* BOOKING */}
    <section className="hc-booking" ref={bookingRef}>
  <div className="hc-booking-container">

    {/* LEFT TEXT */}
    <div className="hc-booking-left scroll-animate">
      <h1 className="hcb">Health Checkup Booking</h1>
      <p>
        Schedule a complete health checkup for your pet easily and securely.
        Choose your preferred date and time let our experts take care of your pet’s
        health.
      </p>
      <button className="hc-booknow-btn">
  Book Now →
</button>

    </div>

    {/* RIGHT FORM */}
    <form onSubmit={handleSubmit} className="hc-booking-form scroll-animate">

      <div className="form-row">
        <input
          placeholder="Enter your pet name"
          value={formData.ownerName}
          onChange={(e) =>
            setFormData({ ...formData, ownerName: e.target.value })
          }
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          required
        />
      </div>

      <div className="form-row">
        <select
          value={formData.petType}
          onChange={(e) =>
            setFormData({ ...formData, petType: e.target.value })
          }
          required
        >
          <option value="">Pet Type</option>
          <option>Dog</option>
          <option>Cat</option>
        </select>

        <select
          value={formData.petAge}
          onChange={(e) =>
            setFormData({ ...formData, petAge: e.target.value })
          }
          required
        >
          <option value="">Pet Age</option>
          <option>Puppy</option>
          <option>Adult Dog</option>
          <option>Kitten</option>
          <option>Adult Cat</option>
        </select>
      </div>

      <div className="form-row">
        <input
          type="date"
          value={formData.date}
          onChange={(e) =>
            setFormData({ ...formData, date: e.target.value })
          }
          required
        />

        <input
          type="time"
          value={formData.time}
          onChange={(e) =>
            setFormData({ ...formData, time: e.target.value })
          }
          required
        />
      </div>

      <textarea
        placeholder="Describe your pet problem"
        value={formData.problem}
        onChange={(e) =>
          setFormData({ ...formData, problem: e.target.value })
        }
        required
      />

      <button id="sub" type="submit">
        Book Now
      </button>
    </form>

  </div>
</section>

    </div>
  );
};

export default HealthCheckup;
