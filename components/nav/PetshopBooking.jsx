import React, { useState } from "react";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import { placeOrder } from "../../redexx/petshopSlice";

const PetshopBooking = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.petshop.cart);

  const [form, setForm] = useState({
    name: "",
    address: "",
    mobile: "",
  });

  const submit = (e) => {
    e.preventDefault();

    dispatch(placeOrder({
      customer: form,
      items: cart,
      date: new Date().toLocaleString(),
    }));

    Swal.fire("Booking Confirmed 🐾");
  };

  return (
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e => setForm({...form, name:e.target.value})} required />
      <input placeholder="Address" onChange={e => setForm({...form, address:e.target.value})} required />
      <input placeholder="Mobile" onChange={e => setForm({...form, mobile:e.target.value})} required />
      <button type="submit">Confirm Booking</button>
    </form>
  );
};

export default PetshopBooking;
