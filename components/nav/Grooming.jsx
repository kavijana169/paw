import React, {  useRef,useState, useEffect} from "react";
import { useNavigate } from "react-router-dom";

import "./Grooming.css";
import Swal from "sweetalert2";


const slides = [
  {
    img: "https://i.pinimg.com/1200x/3f/22/7c/3f227cfa485f9239e38b9f986be19809.jpg",
    title: "PAWZY CLINIC",
    desc: "Gentle professional grooming for happy pets",
  },
  {
    img: "https://i.pinimg.com/1200x/2c/46/00/2c4600d121b447497ec4ae7fdd0b2e1b.jpg",
    title: "PAWZY CLINIC",
    desc: "Relaxing spa experience with expert care",
  },
  {
    img: "https://demo.casethemes.net/petcafy/wp-content/uploads/2024/12/services6-min-scaled.jpg",
    title: "PAWZY CLINIC ",
    desc: "Perfect styling for dogs & cats",
  },
];


const prices = {
  Dog: {
    Bathing: 799,
    "Spa & Massage": 999,
    "Hair Trimming": 699,
    "Nail Cutting": 499,
  },
  Cat: {
    Bathing: 799,
    "Spa & Massage": 899,
    "Hair Trimming": 599,
    "Nail Cutting": 399,
  },
};



const Grooming = () => {
  /* =======================
     STATE
  ======================= */
 const [form, setForm] = useState({
  petName: "",
  mobile: "",
  email: "",
  date: "",
  time: "",
  petType: "",
  purpose: [],
});


  /* =======================
     PRICES
  ======================= */
  const prices = {
    Dog: {
      Bathing: 799,
      "Spa & Massage": 999,
      "Hair Trimming": 699,
      "Nail Cutting": 499,
    },
    Cat: {
      Bathing: 799,
      "Spa & Massage": 899,
      "Hair Trimming": 599,
      "Nail Cutting": 399,
    },
  };

  /* =======================
     CALCULATION
  ======================= */
  const totalAmount = form.purpose.reduce((sum, item) => {
    if (!form.petType) return sum;
    return sum + (prices[form.petType]?.[item] || 0);
  }, 0);

  let discountPercent = 0;
  if (form.purpose.length === 2) discountPercent = 10;
  if (form.purpose.length === 3) discountPercent = 15;
  if (form.purpose.length === 4) discountPercent = 20;

  const discount = Math.round((totalAmount * discountPercent) / 100);
  const finalAmount = totalAmount - discount;

  /* =======================
     HANDLERS
  ======================= */
  const handlePurpose = (value) => {
    setForm((prev) => ({
      ...prev,
      purpose: prev.purpose.includes(value)
        ? prev.purpose.filter((p) => p !== value)
        : [...prev.purpose, value],
    }));
  };

  const handleMobileChange = (e) => {
    const onlyNums = e.target.value.replace(/\D/g, "");
    if (onlyNums.length <= 10) {
      setForm({ ...form, mobile: onlyNums });
    }
  };



const handleSubmit = (e) => {
  e.preventDefault();

  let newErrors = {};

  if (!form.petName.trim()) newErrors.petName = true;
  if (!form.mobile || form.mobile.length !== 10) newErrors.mobile = true;
  if (!form.email.trim()) newErrors.email = true;
  if (!form.petType) newErrors.petType = true;
  if (form.purpose.length === 0) newErrors.purpose = true;

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) {
    Swal.fire({
      icon: "error",
      title: "Fill all details 😿",
      text: "Please complete all required fields",
    });
    return;
  }

  /* =========================
     🔥 LOCAL STORAGE SAVE
  ========================= */
  const bookingData = {
    ...form,
    totalAmount,
    discount,
    finalAmount,
    bookedAt: new Date().toISOString(),
  };

  const existingBookings =
    JSON.parse(localStorage.getItem("groomingBookings")) || [];

  existingBookings.push(bookingData);

  localStorage.setItem(
    "groomingBookings",
    JSON.stringify(existingBookings)
  );

  /* =========================
     ✅ SUCCESS ALERT
  ========================= */
  Swal.fire({
    icon: "success",
    title: "Booking Confirmed 🎉",
    text: "🐶 Your grooming slot is booked 🐱",
  });

  /* =========================
     🔥 CLEAR FORM
  ========================= */
setForm({
  petName: "",
  mobile: "",
  email: "",
  date: "",
  time: "",
  petType: "",
  purpose: [],
});

};




  /* =======================
     JSX
  ======================= */



 const bookingRef = useRef(null);
const [petType, setPetType] = useState("Dog"); // default

const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState("right");





const scrollToBooking = () => {
  bookingRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};







  // 🔥 AUTO SLIDE
  useEffect(() => {
    const timer = setInterval(() => {
      setDir("right");
      setIndex((i) => (i + 1) % slides.length);
    }, 4000); // 4 sec

    return () => clearInterval(timer);
  }, []);

  const next = () => {
    setDir("right");
    setIndex((i) => (i + 1) % slides.length);
  };

  const prev = () => {
    setDir("left");
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  };



  

useEffect(() => {
  setIndex(0); // start at first slide immediately

  const timer = setInterval(() => {
    setDir("right");
    setIndex((i) => (i + 1) % slides.length);
  }, 4000);

  return () => clearInterval(timer);
}, []);

  
  
  

const [errors, setErrors] = useState({});




  const dogServices = [
    { name: "Salon Bath", price: 799, img: "https://i.pinimg.com/736x/28/4e/5c/284e5c00c4f4a390a4496cbcc2c44191.jpg" },
    { name: "Spa & Massage", price: 999, img: "https://i.pinimg.com/1200x/3c/63/96/3c6396c100c194ede272e483bc5364f0.jpg" },
    { name: "Hair Trimming", price: 699, img: "https://i.pinimg.com/736x/72/f2/d0/72f2d06db86cd7ebaaac2af6de013fda.jpg" },
    { name: "Nail Clipping", price: 499, img: "https://i.pinimg.com/1200x/9f/4d/5b/9f4d5bc9e897ecd8eda8467e46ed18e4.jpg" },
  ];

  const catServices = [
    { name: "Gentle Bath", price: 799, img: "https://i.pinimg.com/1200x/0a/15/5f/0a155fa23553cf0ac817fca9caf0ceb0.jpg" },
    { name: "Spa & Massage", price: 899, img: "https://i.pinimg.com/736x/60/62/5f/60625f0e8a61e20b55bd90e2236abfb4.jpg" },
    { name: "Hair Trimming", price: 599, img: "https://i.pinimg.com/1200x/05/da/da/05dada9b8765d0ad1264ffe9762e83af.jpg" },
    { name: "Nail Clipping", price: 399, img: "https://i.pinimg.com/1200x/9f/73/db/9f73db1cf967073e63512a9e8da8d641.jpg" },
  ];


    // FULL PAGE SCROLL ANIMATION
  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }, []);
  
  return (
    <div className="grooming-page">
      <h2 className="section">Pet Grooming Services</h2>

      {/* MAIN CAROUSEL WITH 3 SLIDES */}
      <section className="hero-wrap section">
      <div className="hero">
        <img
          key={index}
          src={slides[index].img}
          className={`hero-img slide-${dir}`}
          alt=""
        />

        <div className="hero-text">
          <h1>{slides[index].title}</h1>
          <p>{slides[index].desc}</p>
        </div>

        <button className="nav left" onClick={prev}>❮</button>
        <button className="nav right" onClick={next}>❯</button>

        <div className="dots">
          {slides.map((_, i) => (
            <span
              key={i}
              className={`dot ${i === index ? "active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
    
      <div  id="label" className="info-box section">
        <img src="https://i.pinimg.com/736x/1b/c6/25/1bc625ad6be27572c13dfd9985d5f94b.jpg" alt="" id="cd"  style={{ width: '70px', height: 'auto' }}  /> 
      <div className="st"> <strong> Pet grooming</strong> improves your pet’s hygiene, <br /> comfort and overall health. </div> 
      </div>


      {/* DOG GROOMING */}
      <div className="groom-card section">
        <div className="groom-header">
          <h3>Dog Grooming</h3>
<button onClick={scrollToBooking}>Book Now</button>



        </div>
        <div className="service-grid">
          {dogServices.map((service) => (
            <div className="service-item fade-up" key={service.name}>
              <img src={service.img} alt={service.name} />
              <span>{service.name}</span>
              <p className="price">₹{service.price}</p>
            </div>
          ))}
        </div>
        <div className="discount-box">⭐ Book all 4 services & get <strong>20% OFF</strong></div>
      </div>

      {/* CAT GROOMING */}
      <div className="groom-card section">
        <div className="groom-header">
          <h3>Cat Grooming</h3>
<button onClick={scrollToBooking}>Book Now</button>



        </div>
        <div className="service-grid ">
          {catServices.map((service) => (
            <div className="service-item fade-up" key={service.name}>
              <img src={service.img} alt={service.name} />
              <span>{service.name}</span>
              <p className="price">₹{service.price}</p>
            </div>
          ))}
        </div>
        <div className="discount-box">⭐ Book all 4 services & get <strong>15% OFF</strong></div>
      </div>

      {/* OUR PROMISE */}
      <div id="label" className="info-box section">
        <img src="https://i.pinimg.com/736x/96/77/33/967733993178c75b844792769a32e309.jpg" alt=""  id="cd"  style={{ width: '70px', height: 'auto' }} /> 
         <div className="st"> <strong>Our Promise </strong>
       we believe every pet deserves to feel clean, relaxed, and confident.</div>
      </div>


   <div className="curve-wrapper">

  {/* LEFT ILLUSTRATION */}
  <div className="curve-left">
        <h2 className="h">Hello..! <br /> We are glad to see you :-)</h2>
  <img
  src="https://i.pinimg.com/736x/84/ef/66/84ef66d49d5ade3cb650fd44fdfef53f.jpg"
  alt="welcome"
/>

  </div>

  {/* RIGHT TABLE CARD */}
  <div   ref={bookingRef}  className="curve-right booking-wrapper section">
    <div className="table-card">
      <h2 className="ha">“ Happy fur starts here ” </h2>

      <form className="table-form" onSubmit={handleSubmit}>
<input
  className={`in ${errors.petName ? "error" : ""}`}
  type="text"
  placeholder="Pet Name"
  value={form.petName}
  onChange={(e) =>
    setForm({ ...form, petName: e.target.value })
  }
/>


<input
  className={`in ${errors.mobile ? "error" : ""}`}
  type="text"
  placeholder="Mobile Number"
  value={form.mobile}
  maxLength={10}
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, ""); // numbers only
    setForm({ ...form, mobile: value });
  }}
/>


<input
  className="in"
  type="email"
  placeholder="Email"
  value={form.email}
  onChange={(e) => setForm({ ...form, email: e.target.value })}
/>

<input
  className="in"
  type="date"
  value={form.date}
  onChange={(e) => setForm({ ...form, date: e.target.value })}
/>

<input
  className="in"
  type="time"
  value={form.time}
  onChange={(e) => setForm({ ...form, time: e.target.value })}
/>



        <select  className='in' 
  value={form.petType}
  onChange={(e) =>
    setForm({ ...form, petType: e.target.value })
  }
>
  <option value="">Select Pet</option>
  <option value="Dog">Dog</option>
  <option value="Cat">Cat</option>
</select>


<h4 className="purpose-title pt">Select Purpose</h4>

<div className="service-box">
  <label className="sb">
    <input
      type="checkbox"
      checked={form.purpose.includes("Bathing")}
      onChange={() => handlePurpose("Bathing")}
    />
    Bath
  </label>

  <label className="sb">
    <input
      type="checkbox"
      checked={form.purpose.includes("Spa & Massage")}
      onChange={() => handlePurpose("Spa & Massage")}
    />
    Spa
  </label>

  <label className="sb">
    <input
      type="checkbox"
      checked={form.purpose.includes("Hair Trimming")}
      onChange={() => handlePurpose("Hair Trimming")}
    />
    Hair Trim
  </label>

  <label className="sb nc">
    <input
      type="checkbox"
      checked={form.purpose.includes("Nail Cutting")}
      onChange={() => handlePurpose("Nail Cutting")}
    />
    Nail Cut
  </label>
  
</div>

       <div id='bb'className="bill-box">
  <div className="bill-row">
    <span>Total</span>
    <span>₹{totalAmount}</span>
  </div>

  {discountPercent > 0 && (
    <div className="bill-row discount-row">
      <span>Discount ({discountPercent}%)</span>
      <span>-₹{discount}</span>
    </div>
  )}

  <div className="bill-row final">
    <span>Final Amount</span>
    <span>₹{finalAmount}</span>
  </div>

  {discountPercent > 0 && (
    <div className="discount-badge">
      🎉 You saved ₹{discount}
    </div>
  )}
</div>



       <button className="ba" type="submit">Book Appointment</button>

      </form>
    </div>
  </div>

</div>


    </div>
  );
};

export default Grooming;
