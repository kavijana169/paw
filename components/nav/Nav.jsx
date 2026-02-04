import React, { useState } from "react";
import "./Nav.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { TbBasketHeart } from "react-icons/tb";
import { MdOutlineConnectWithoutContact } from "react-icons/md";
import { GiCandlestickPhone } from "react-icons/gi";


const Nav = () => {
  const navigate = useNavigate();
  // Redux-la irunthu cart items edukkuroom
  const cartItems = useSelector((state) => state.cart.items); 
  const totalCount = cartItems.length;

  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  const [openService, setOpenService] = useState(false);

  const closeAll = () => {
    setOpenService(false);
  };

  return (
    <nav className="navbar">
      {/* LOGO */}
      <div className="navbar-left" onClick={() => navigate("/")}>
       
                            <img id="pawzyicon"
                                src="https://cdn-icons-png.flaticon.com/512/1076/1076928.png"
                                alt="paw"
                                className="paw-icon pawzyicon"
                            />
                            <span className="pawzy">ραωƶყ</span>
                       
      </div>

      {/* MENU */}
      <ul className="navbar-center">
        <li>
          <NavLink to="/" className="nav-link" onClick={closeAll}>
           <strong>𝖧𝗈𝗆𝖾</strong>
          </NavLink>
        </li>

        <li>
          <NavLink to="/about" className="nav-link" onClick={closeAll}>
           <strong>𝖠𝖻𝗈𝗎𝗍</strong> 
          </NavLink>
        </li>

        {/* SERVICES */}
        <li className="dropdown">
          <span
            className="nav-link dropdown-title"
            onClick={() => setOpenService(!openService)}
          >
             <strong> 𝖲𝖾𝗋𝗏𝗂𝖼𝖾𝗌 ▾</strong>
          </span>

          {openService && (
            <ul className="dropdown-menu">
              <li onClick={() => { navigate("/pawzyclinic"); closeAll(); }}>
                Pawzy Clinic
              </li>
              <li onClick={() => { navigate("/grooming"); closeAll(); }}>
                Grooming
              </li>
              <li onClick={() => { navigate("/petcare"); closeAll(); }}>
                Pet Care
              </li>
            </ul>
          )}
        </li>

        <li>
          <NavLink to="/petshop" className="nav-link" onClick={closeAll}>
          <strong>𝖲𝗁𝗈𝗉𝗌</strong>  
          </NavLink>
        </li>

        <li>
          <NavLink to="/ordersummary" className="nav-link" onClick={closeAll}>
            <strong>𝖮𝗋𝖽𝖾𝗋𝗌</strong> 
          </NavLink>
        </li>
      </ul>
{/* RIGHT ICONS */}
<div className="navbar-right">
  <NavLink to="/contact" className="nav-link" onClick={closeAll}>
    <GiCandlestickPhone className="contact-icon" />
  </NavLink>

  <NavLink to="/cart" className="nav-link cart-link">
    {totalCount > 0 && <span className="badge">{totalCount}</span>}
    <TbBasketHeart className="cart-icon" />
  </NavLink>
</div>

    </nav>
  );
};

export default Nav;
