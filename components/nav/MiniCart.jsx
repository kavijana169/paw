import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../../redexx/cartSlice";
import { useNavigate } from "react-router-dom";
import "./MiniCart.css";


const MiniCart = ({ close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="mini-cart">
      {cartItems.length === 0 && <p>Cart is empty</p>}

      {cartItems.map(item => (
        <div className="mini-item" key={item.id}>
          <img src={item.image} width="60" />
          <div>
            <p>{item.name}</p>
            <p>QTY: {item.qty}</p>
            <p>${item.price * item.qty}</p>
          </div>

          <button onClick={() => dispatch(removeFromCart(item.id))}>
            ❌
          </button>
        </div>
      ))}

      <hr />
      <h4>Total: ${total}</h4>

      <div className="mini-actions">
        <button onClick={() => {
          navigate("/cart");
          close();
        }}>
          Cart
        </button>

        <button onClick={() => {
          navigate("/checkout");
          close();
        }}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default MiniCart;
