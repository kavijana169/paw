// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { addBooking } from "../../redexx/groombookingSlice";
// import Swal from "sweetalert2";
// import "./GroomBooking.css";

// const GroomBooking = () => {
//   const dispatch = useDispatch();

//   // 🐶🐱 Price map
// const prices = {
//   Dog: {
//     "Bathing": 799,
//     "Spa & Massage": 999,
//     "Hair Trimming": 699,
//     "Nail Cutting": 499
//   },
//   Cat: {
//     "Bathing": 799,
//     "Spa & Massage": 899,
//     "Hair Trimming": 599,
//     "Nail Cutting": 399
//   }
// };


//   const [form, setForm] = useState({
//     petName: "",
//     petType: "",
//     purpose: [],
//     mobile: "",
//     email: ""
//   });

//   // 💰 TOTAL
//   const totalAmount = form.purpose.reduce((sum, service) => {
//     if (!form.petType) return sum;
//     return sum + (prices[form.petType][service] || 0);
//   }, 0);

//   // 🎯 DISCOUNT %
//   let discountPercent = 0;
//   if (form.purpose.length === 2) discountPercent = 10;
//   else if (form.purpose.length === 3) discountPercent = 15;
//   else if (form.purpose.length === 4) discountPercent = 20;

//   const discount = (totalAmount * discountPercent) / 100;
//   const finalAmount = totalAmount - discount;

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handlePurpose = (e) => {
//     const value = e.target.value;
//     setForm({
//       ...form,
//       purpose: form.purpose.includes(value)
//         ? form.purpose.filter((p) => p !== value)
//         : [...form.purpose, value]
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     dispatch(
//       addBooking({
//         ...form,
//         totalAmount,
//         discount,
//         finalAmount
//       })
//     );

//     Swal.fire({
//       icon: "success",
//       title: "Booking Confirmed 🐾",
//       text: `Final Amount: ₹${finalAmount}`,
//       confirmButtonColor: "#ff7a00"
//     });

//     setForm({
//       petName: "",
//       petType: "",
//       purpose: [],
//       mobile: "",
//       email: ""
//     });
//   };

//   return (
//     <div className="groom-booking">
//       <h2>Grooming Booking</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           name="petName"
//           placeholder="Pet Name"
//           value={form.petName}
//           onChange={handleChange}
//           required
//         />

//         <select
//           name="petType"
//           value={form.petType}
//           onChange={handleChange}
//           required
//         >
//           <option value="">Select Pet</option>
//           <option value="Dog">Dog</option>
//           <option value="Cat">Cat</option>
//         </select>

//         <h4>Purpose</h4>
//         <div className="purpose-box">
//           {["Salon", "Spa", "Hair Trimming", "Nail Cut"].map((item) => (
//             <label
//               key={item}
//               className={`purpose-btn ${
//                 form.purpose.includes(item) ? "active" : ""
//               }`}
//             >
//               <input
//                 type="checkbox"
//                 value={item}
//                 onChange={handlePurpose}
//                 checked={form.purpose.includes(item)}
//                 hidden
//               />
//               {item}
//             </label>
//           ))}
//         </div>

//         <input
//           name="mobile"
//           placeholder="Mobile Number"
//           value={form.mobile}
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="email"
//           name="email"
//           placeholder="Email Address"
//           value={form.email}
//           onChange={handleChange}
//           required
//         />

//         <div className="bill-box">
//   <p>Total: ₹{totalAmount}</p>

//   {discountPercent > 0 && (
//     <p className="discount">
//       Discount ({discountPercent}%): -₹{discount}
//     </p>
//   )}

//   <h4>Final Amount: ₹{finalAmount}</h4>

//   {/* 👇 ADD HERE */}
//   {discountPercent > 0 && (
//     <div className="discount-animate">
//       🎉 You saved ₹{discount}
//     </div>
//   )}
// </div>


//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default GroomBooking;



import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addBooking } from "../../redexx/groombookingSlice";
import Swal from "sweetalert2";
import "./GroomBooking.css";

const GroomBooking = () => {
  const dispatch = useDispatch();

  const prices = {
    Dog: {
      "Bathing": 799,
      "Spa & Massage": 999,
      "Hair Trimming": 699,
      "Nail Cutting": 499
    },
    Cat: {
      "Bathing": 799,
      "Spa & Massage": 899,
      "Hair Trimming": 599,
      "Nail Cutting": 399
    }
  };

  const [form, setForm] = useState({
    petName: "",
    petType: "",
    purpose: [],
    mobile: "",
    email: ""
  });

  const totalAmount = form.purpose.reduce((sum, service) => {
    if (!form.petType) return sum;
    return sum + (prices[form.petType][service] || 0);
  }, 0);

  let discountPercent = 0;
  if (form.purpose.length === 2) discountPercent = 10;
  else if (form.purpose.length === 3) discountPercent = 15;
  else if (form.purpose.length === 4) discountPercent = 20;

  const discount = (totalAmount * discountPercent) / 100;
  const finalAmount = totalAmount - discount;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePurpose = (e) => {
    const value = e.target.value;
    setForm({
      ...form,
      purpose: form.purpose.includes(value)
        ? form.purpose.filter((p) => p !== value)
        : [...form.purpose, value]
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      addBooking({
         serviceType: "Grooming",
        ...form,
        totalAmount,
        discount,
        finalAmount
      })
    );

    Swal.fire({
      icon: "success",
      title: "Booking Confirmed 🐾",
      text: `Final Amount: ₹${finalAmount}`,
      confirmButtonColor: "#ff7a00"
    });

    setForm({
      petName: "",
      petType: "",
      purpose: [],
      mobile: "",
      email: ""
    });
  };

  return (
    <div className="groom-booking">
      <h2>Grooming Booking</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="petName"
          placeholder="Pet Name"
          value={form.petName}
          onChange={handleChange}
          required
        />

        <select
          name="petType"
          value={form.petType}
          onChange={handleChange}
          required
        >
          <option value="">Select Pet</option>
          <option value="Dog">Dog</option>
          <option value="Cat">Cat</option>
        </select>

        <h4>Purpose</h4>
        <div className="purpose-box">
          {["Bathing", "Spa & Massage", "Hair Trimming", "Nail Cutting"].map((item) => (
            <label
              key={item}
              className={`purpose-btn ${form.purpose.includes(item) ? "active" : ""}`}
            >
              <input
                type="checkbox"
                value={item}
                onChange={handlePurpose}
                checked={form.purpose.includes(item)}
                hidden
              />
              {item}
            </label>
          ))}
        </div>

        <input
          name="mobile"
          placeholder="Mobile Number"
          value={form.mobile}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <div className="bill-box">
          <p>Total: ₹{totalAmount}</p>

          {discountPercent > 0 && (
            <p className="discount">
              Discount ({discountPercent}%): -₹{discount}
            </p>
          )}

          <h4>Final Amount: ₹{finalAmount}</h4>

          {discountPercent > 0 && (
            <div className="discount-animate">
              🎉 You saved ₹{discount}
            </div>
          )}
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default GroomBooking;
