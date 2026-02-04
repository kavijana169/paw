import React from "react";
import "./OrderSummary.css";

const OrderSummary = () => {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (orders.length === 0) {
    return (
      <div className="order-summary">
        <h2>No orders found 🐾</h2>
      </div>
    );
  }

  return (
    <div className="order-summary">
      <h2>Order Summary</h2>

      {orders.map((order, index) => {
        const orderTotal = order.items.reduce(
          (sum, item) => sum + item.price * item.qty,
          0
        );

        return (
          <div className="order-card" key={index}>
            <h3>Order #{index + 1}</h3>

            <div className="order-items">
              {order.items && order.items.length > 0 ? (
                order.items.map((item) => (
                  <div className="order-item" key={item.id}>
                    <img
                      src={item.img || item.image}
                      alt={item.name || item.title}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                          process.env.PUBLIC_URL + "/images/no-image.png";
                      }}
                    />
                    <div className="item-details">
                      <p>{item.name || item.title}</p>
                      <p>
                        ₹{item.price} × {item.qty} = ₹{item.price * item.qty}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p>No items</p>
              )}
            </div>

            <h4 className="order-total">Total Amount: ₹{orderTotal}</h4>
          </div>
        );
      })}
    </div>
  );
};

export default OrderSummary;
