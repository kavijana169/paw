import React, { useState } from "react";
import "./Cart.css";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  increaseQty,
  decreaseQty,
  removeFromCart,
  clearCart,
} from "../../redexx/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const [showCheckout, setShowCheckout] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
  });

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const submitOrder = (e) => {
    e.preventDefault();

    const orderData = {
      customer: form,
      items: cartItems,
      date: new Date().toLocaleString(),
    };

    const oldOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...oldOrders, orderData]));

    dispatch(clearCart());
    setShowCheckout(false);

   Swal.fire({
  title: "Order Placed Successfully ✅",
  html: `
    <div class="swal-nyan-wrap">
      <img 
        src="https://media.giphy.com/media/sIIhZliB2McAo/giphy.gif"
        class="swal-nyan"
        alt="nyan cat"
      />
  
    </div>
  `,
  confirmButtonText: "OK",
  background: "#f7f5ff",
  color: "#2C2354",
  confirmButtonColor: "#B99CFF",
  allowOutsideClick: false,
  didClose: () => {
    navigate("/ordersummary");   // OK click panna home pogum
  }
});

  };

  return (
    <div className="cart-wrapper">
      <h2 className="yc">Your Cart 🛒</h2>

      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty</p>
      ) : (
        <>
          <div className="cart-table">
            <div className="cart-row header">
              <span>Product</span>
              <span>Price</span>
              <span>Qty</span>
              <span>Total</span>
              <span>Remove</span>
            </div>

            {cartItems.map((item) => (
              <div className="cart-row" key={item.id}>
                <div className="product">
                  {item.img || item.image ? (
                    <img
                      src={item.img || item.image}
                      alt={item.name || item.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = process.env.PUBLIC_URL + "/images/no-image.png";
                      }}
                    />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                  <p>{item.name || item.title}</p>
                </div>

                <span>₹{item.price}</span>

                <div className="qty-box">
                  <button onClick={() => dispatch(decreaseQty(item.id))}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                </div>

                <span>₹{item.price * item.qty}</span>

                <button className="remove-btn" onClick={() => dispatch(removeFromCart(item.id))}>
                  X
                </button>
              </div>
            ))}
          </div>

          <div className="cart-totals">
            <h3>Total Amount</h3>
            <div className="totals-row">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            <button className="checkout-btn" onClick={() => setShowCheckout(true)}>
              Proceed to checkout
            </button>
          </div>
        </>
      )}

      {showCheckout && (
        <div className="checkout-modal">
          <form className="checkout-box" onSubmit={submitOrder}>
            <h3>Checkout Details</h3>

            <input
              required
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              required
              placeholder="Mobile Number"
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            />
            <input
              required
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <textarea
              required
              placeholder="Address"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />

            <p className="cod"> ----- 💰 Cash on Delivery only ----- </p>

            <button type="submit" className="confirm-btn">
              Submit Order
            </button>
            <button
              type="button"
              className="close-btn"
              onClick={() => {
                setShowCheckout(false);
                setForm({ name: "", mobile: "", email: "", address: "" });
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Cart;
