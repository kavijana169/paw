import React, { useState } from "react";
import "./PetCare.css";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addPetcareBooking } from "../../redexx/petcareBookingSlice";
import Swal from "sweetalert2";



const petCarePlans = [
  {
    title: "Kitten Care",
    image:
      "https://i.pinimg.com/1200x/37/91/5f/37915f56c32ee6633c4f64da979e2568.jpg",

    hourPrices: [
      { label: "2 Hours", price: "₹399" },
      { label: "4 Hours", price: "₹699" },
      { label: "6 Hours", price: "₹999" },
      { label: "8 Hours", price: "₹1299" },
    ],

    dayPrices: [
      { label: "1-2 Days", price: "₹1399" },
      { label: "3-6 Days", price: "₹2499" },
      { label: "4-8 Days", price: "₹4699" },
    ],
  },

  {
    title: "Adult Cat Care",
    image:
      "https://i.pinimg.com/736x/d4/31/12/d43112584b9db2d899c1afc66c7f0428.jpg",

    hourPrices: [
      { label: "2 Hours", price: "₹449" },
      { label: "4 Hours", price: "₹749" },
      { label: "6 Hours", price: "₹1099" },
      { label: "8 Hours", price: "₹1399" },
    ],

    dayPrices: [
      { label: "1-2 Days", price: "₹1599" },
      { label: "3-6 Days", price: "₹2699" },
      { label: "4-8 Days", price: "₹4999" },
    ],
  },

  {
    title: "Puppy Care",
    image:
      "https://i.pinimg.com/736x/b2/ba/d1/b2bad1bc807f25ed2b91c9efc4613534.jpg",

    hourPrices: [
      { label: "2 Hours", price: "₹499" },
      { label: "4 Hours", price: "₹799" },
      { label: "6 Hours", price: "₹1199" },
      { label: "8 Hours", price: "₹1499" },
    ],

    dayPrices: [
      { label: "1-2 Days", price: "₹1799" },
      { label: "3-6 Days", price: "₹2899" },
      { label: "4-8 Days", price: "₹5399" },
    ],
  },

  {
    title: "Dog Care",
    image:
      "https://i.pinimg.com/736x/13/60/42/1360427c45d747b707ca5a60362e779f.jpg",

    hourPrices: [
      { label: "2 Hours", price: "₹549" },
      { label: "4 Hours", price: "₹899" },
      { label: "6 Hours", price: "₹1299" },
      { label: "8 Hours", price: "₹1599" },
    ],

    dayPrices: [
      { label: "1-2 Days", price: "₹1999" },
      { label: "3-6 Days", price: "₹3099" },
      { label: "4-8 Days", price: "₹5899" },
    ],
  },
];

const PetCare = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState(null);
const dispatch = useDispatch();

  const [form, setForm] = useState({
    petName: "",
    planType: "",
    planValue: "",
    date: "",
    mobile: "",
    email: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  // 🔴 VALIDATION
  if (
    !form.petName ||
    !form.planType ||
    !form.planValue ||
    !form.date ||
    !form.mobile ||
    !form.email
  ) {
    Swal.fire({
      icon: "error",
      title: "Incomplete Details ❌",
      text: "Please fill all booking details before submitting",
      confirmButtonColor: "#ff5a00",
    });
    return;
  }

  const bookingData = {
    serviceType: "Pet Care",
    ...form,
    id: Date.now(),
  };

  // ✅ REDUX STORE
  dispatch(addPetcareBooking(bookingData));

  // ✅ LOCAL STORAGE SAVE
  const existingBookings =
    JSON.parse(localStorage.getItem("petcareBookings")) || [];

  localStorage.setItem(
    "petcareBookings",
    JSON.stringify([...existingBookings, bookingData])
  );

Swal.fire({
  title: "Booking Successful🐾",
  text: "Your pet care booking has been confirmed..!",
  imageUrl: "https://i.pinimg.com/1200x/09/46/3a/09463af4925381537e2c81787084e116.jpg",
  imageWidth: 200,
  imageHeight: 200,
  imageAlt: "Custom image"
});

  // ✅ FORM RESET
  setForm({
    petName: "",
    planType: "",
    planValue: "",
    date: "",
    mobile: "",
    email: "",
  });
};


  return (
    <div className="petcare-container">
      <h1 className="petcare-title">Pet Care Plans</h1>
      <p className="petcare-subtitle">
        Flexible Hour-wise & Day-wise Pet Care 
      </p>

      <div className="petcare-grid">
        {petCarePlans.map((item, index) => (
          <div className="petcare-card" key={index}>
            <img src={item.image} alt={item.title} className="petcare-img" />

            <h2>{item.title}</h2>
            <span className="pet-type">{item.pet}</span>

            <p
              className="see-plans"
              onClick={() =>
                setOpenIndex(openIndex === index ? null : index)
              }
            >
              {openIndex === index ? "Hide Plans ▲" : "See Plans ▼"}
            </p>

            {openIndex === index && (
              <>
                {/* HOURS TABLE */}
                <div className="plan-table">
                  <div className="table-head">
                    <span>Hours</span>
                    <span>Price</span>
                  </div>

                  {item.hourPrices.map((h, i) => (
                    <div className="table-row" key={i}>
                      <span>{h.label}</span>
                      <span>{h.price}</span>
                    </div>
                  ))}
                </div>

                {/* DAYS TABLE */}
                <div className="plan-table">
                  <div className="table-head">
                    <span>Days</span>
                    <span>Price</span>
                  </div>

                  {item.dayPrices.map((d, i) => (
                    <div className="table-row" key={i}>
                      <span>{d.label}</span>
                      <span>{d.price}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

          </div>
        ))}
      </div>



      
       <div className="petcare-booking-container">
      <h2 className="pcb">Pet Care Booking</h2>

      <form onSubmit={handleSubmit} className="petcare-form">

        <input
          type="text"
          name="petName"
          placeholder="Pet Name"
          value={form.petName}
          onChange={handleChange}
          required
        />

 <input
          type="tel"
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <select 
          name="planType"
          value={form.planType}
          onChange={handleChange}
          required
        >
          <option value="">Select Plan Type</option>
          <option value="Hour">Hour Based</option>
          <option value="Days">Day Based</option>
        </select>

        {form.planType === "Hour" && (
          <select
            name="planValue"
            value={form.planValue}
            onChange={handleChange}
            required
          >
            <option value="">Select Hours</option>
            <option value="2 Hours">2 Hours</option>
            <option value="4 Hours">4 Hours</option>
            <option value="6 Hours">6 Hours</option>
            <option value="8 Hours">8 Hours</option>
          </select>
        )}

        {form.planType === "Days" && (
          <select
            name="planValue"
            value={form.planValue}
            onChange={handleChange}
            required
          >
            <option value="">Select Days</option>
            <option value="1-2 Days">1-2 Days</option>
            <option value="3-6 Days">3-6 Days</option>
            <option value="4-8 Days">4-8 Days</option>
          </select>
        )}

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

       
        <button id="pc" type="submit" className="book-btn">
          Book Pet Care
        </button>
      </form>
    </div>


    

    </div>
  );
};

export default PetCare;