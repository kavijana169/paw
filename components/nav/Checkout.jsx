import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

const Checkout = () => {
  const navigate = useNavigate();

  // ✅ ALL hooks INSIDE component
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("cod");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !mobile || !address) {
      setError("All fields are required");
      return;
    }

     // ✅ 10 digit mobile validation
  if (!/^\d{10}$/.test(mobile)) {
    setError("Mobile number must be 10 digits");
    return;
  }
   setError("");
  navigate("/ordersuccess");
  };

  return (
    <div className="checkout">
      <form onSubmit={handleSubmit}>
        <h2>Checkout Details</h2>

        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

       <input
  type="tel"
  placeholder="Mobile Number"
  value={mobile}
  maxLength="10"
  onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
/>


        <textarea
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <div className="payment-box">
          <h4>Payment Method</h4>
          <label>
            Cash on Delivery (Only Available)
          </label>
          <br />
        </div>

        {error && <p className="error-text">{error}</p>}

        <button type="submit">Submit</button>
        <button type="button" onClick={() => navigate(-1)}>
          Cancel
        </button>
      </form>
    </div>
  );
};

export default Checkout;
