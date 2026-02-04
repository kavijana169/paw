// import React, { useState, useEffect } from "react";
// import { useDispatch } from "react-redux";
// import { addToCart } from "../../redexx/cartSlice";
// import { showLoader, hideLoader } from "../../redexx/loaderSlice";
// import "./PetShop.css";

// import {
//   dogToys,
//   catToys,
//   dogDress,
//   catDress,
//   dogThings,
//   catThings,
// } from "../../data/petshopProducts";

// /* FOOD ITEMS */
// const foodItems = [
//   { id: 1, name: "Puppy Food", price: 750, img: "https://i.pinimg.com/736x/10/0c/40/100c40cb3efb2f26a3f9206d9f866199.jpg", type: "food", petType: "dog" },
//    { id: 2, name: "Soft & Chewy", price: 820, img: "https://i.pinimg.com/736x/72/fc/6a/72fc6acaf927e9a91278d7f0da3fdc95.jpg", type: "food", petType: "dog" },
//   { id: 3, name: "Adult Dog Food", price: 1250, img: "https://i.pinimg.com/736x/b6/d3/58/b6d35808230e083da16cc8744cab54b4.jpg", type: "food", petType: "dog" },
//   { id: 4, name: "Puppy Tubos", price: 980, img: "https://i.pinimg.com/1200x/b9/d8/db/b9d8db76e7a50ed16c8637ee8442d29d.jpg", type: "food", petType: "dog" },
//   { id: 5, name: "Whiskas Kitten Food", price: 520, img: "https://i.pinimg.com/1200x/b4/7a/b5/b47ab5922cfb9b32a3aac1bb67a2e29d.jpg", type: "food", petType: "cat" },
//   { id: 6, name: "Royal Canin Adult Cat", price: 1050, img: "https://i.pinimg.com/736x/3e/59/f7/3e59f7c33e907fcbab21eef28d147770.jpg", type: "food", petType: "cat" },
//    { id: 7, name: "Tinned Adult Cat Food", price: 560, img: "https://i.pinimg.com/1200x/1c/04/8a/1c048a3ae290bb9c1cdad5f0dc7a0e89.jpg", type: "food", petType: "cat" },
//   { id: 8, name: "Friskies Cat Food", price: 690, img: "https://i.pinimg.com/736x/85/c6/f1/85c6f15240030eab3249c1cbc727ba68.jpg", type: "food", petType: "cat" },
// ];

// const PetShop = () => {
//   const dispatch = useDispatch();
//     useEffect(() => {
//     dispatch(showLoader());

//     const timer = setTimeout(() => {
//       dispatch(hideLoader());
//     }, 1500); // animation time

//     return () => clearTimeout(timer);
//   }, [dispatch]);


//   const [selectedPet, setSelectedPet] = useState(null);
//   const [selectedType, setSelectedType] = useState(null);
//   const [filteredData, setFilteredData] = useState([]);

//   const allProducts = [
//     ...foodItems,
//     ...dogToys.map(i => ({ ...i, type: "toys", petType: "dog" })),
//     ...catToys.map(i => ({ ...i, type: "toys", petType: "cat" })),
//     ...dogThings.map(i => ({ ...i, type: "accessories", petType: "dog" })),
//     ...catThings.map(i => ({ ...i, type: "accessories", petType: "cat" })),
//     ...dogDress.map(i => ({ ...i, type: "dress", petType: "dog" })),
//     ...catDress.map(i => ({ ...i, type: "dress", petType: "cat" })),
//   ];





//   /* 🔥 MAIN FIX */
//   useEffect(() => {
//     // NOTHING SELECTED → SHOW ALL
//     if ( !selectedType) {
//       setFilteredData(allProducts);
//       return;
//     }

//     let data = allProducts;

  
//     if (selectedType) {
//       data = data.filter(p => p.type === selectedType);
//     }

//     setFilteredData(data);
//   }, [ selectedType]);

//   return (
//     <div className="petshop-wrapper">
//       <aside className="filters">
//         <h2>Catalog</h2>


//         <div className="filter-block">
//           <h4>Product type</h4>
//           <label>
//             <input
//               type="radio"
//               name="type"
//               onChange={() => setSelectedType("food")}
//             />
//             Food
//           </label>
//           <label>
//             <input
//               type="radio"
//               name="type"
//               onChange={() => setSelectedType("toys")}
//             />
//             Toys
//           </label>
//           <label>
//             <input
//               type="radio"
//               name="type"
//               onChange={() => setSelectedType("accessories")}
//             />
//             Accessories
//           </label>
//           <label>
//             <input
//               type="radio"
//               name="type"
//               onChange={() => setSelectedType("dress")}
//             />
//             Clothing
//           </label>
//         </div>
//       </aside>

//       <section className="catalog">
//         <div className="products-grid">
//           {filteredData.map(p => (
//             <div className="product-card" key={p.id}>
//               <img src={p.img} alt={p.name} />
//               <h4>{p.name}</h4>
//               <p>₹ {p.price}</p>
//               <button onClick={() => dispatch(addToCart(p))}>🛒</button>
//             </div>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default PetShop;
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../../redexx/cartSlice"; 
import { showLoader, hideLoader } from "../../redexx/loaderSlice";
import { FaPlus, FaShoppingCart, FaStar } from "react-icons/fa"; 
import "./PetShop.css";

// Data Imports
import { dogToys, catToys, dogDress, catDress, dogThings, catThings } from "../../data/petshopProducts";

const foodItems = [
  { id: 101, name: "Puppy Food", price: 1150, img: "https://i.pinimg.com/736x/10/0c/40/100c40cb3efb2f26a3f9206d9f866199.jpg", type: "food" },
  { id: 102, name: "Soft & Chewy", price: 820, img: "https://i.pinimg.com/736x/72/fc/6a/72fc6acaf927e9a91278d7f0da3fdc95.jpg", type: "food" },
  { id: 103, name: "Adult Dog Food", price: 1250, img: "https://i.pinimg.com/736x/b6/d3/58/b6d35808230e083da16cc8744cab54b4.jpg", type: "food"},
   { id:104, name: "Puppy Tubos", price: 980, img: "https://i.pinimg.com/1200x/b9/d8/db/b9d8db76e7a50ed16c8637ee8442d29d.jpg", type: "food"},
  { id: 105, name: "Whiskas Kitten Food", price: 520, img: "https://i.pinimg.com/1200x/b4/7a/b5/b47ab5922cfb9b32a3aac1bb67a2e29d.jpg", type: "food" },
  { id: 106, name: "Royal Canin Cat", price: 1050, img: "https://i.pinimg.com/736x/3e/59/f7/3e59f7c33e907fcbab21eef28d147770.jpg", type: "food" },
  { id: 107, name: "Tinned Adult Cat Food", price: 560, img: "https://i.pinimg.com/1200x/1c/04/8a/1c048a3ae290bb9c1cdad5f0dc7a0e89.jpg", type: "food" },
  { id: 108, name: "Friskies Cat Food", price: 1001, img: "https://i.pinimg.com/736x/85/c6/f1/85c6f15240030eab3249c1cbc727ba68.jpg", type: "food" },
];

const PetShop = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const allProducts = [
    ...foodItems,
    ...dogToys.map(i => ({ ...i, type: "toys" })),
    ...catToys.map(i => ({ ...i, type: "toys" })),
    ...dogThings.map(i => ({ ...i, type: "accessories" })),
    ...catThings.map(i => ({ ...i, type: "accessories" })),
    ...dogDress.map(i => ({ ...i, type: "dress" })),
    ...catDress.map(i => ({ ...i, type: "dress" })),
  ];

  const [selectedType, setSelectedType] = useState(""); 
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const filteredData = selectedType 
    ? allProducts.filter(p => p.type === selectedType) 
    : allProducts;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const maxPageButtons = 3;

  useEffect(() => {
    dispatch(showLoader());
    const timer = setTimeout(() => dispatch(hideLoader()), 1000);
    return () => clearTimeout(timer);
  }, [dispatch, selectedType]);

  return (
    <div className="petshop-main-layout">
      {/* SIDEBAR FILTER */}
      <aside className="pet-sidebar">
        <div className="filter-group">
          <h4 className="group-title">PRODUCT TYPE</h4>
          {["food", "toys", "accessories", "dress"].map(type => (
            <label key={type} className="filter-label">
              <input 
                type="radio" 
                name="petProductType" 
                checked={selectedType === type}
                onChange={() => {setSelectedType(type); setCurrentPage(1);}} 
              />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </label>
          ))}
          <button className="reset-btn" onClick={() => setSelectedType("")}>Show All</button>
        </div>
      </aside>

      {/* PRODUCTS DISPLAY */}
      <section className="pet-catalog-area">
        <div className="pet-products-grid">
          {currentItems.map((p) => (
            <div className="pet-card" key={p.id}>
              <div className="pet-img-box">
                {p.price > 1000 && <span className="hot-tag">HOT</span>}
                <img src={p.img} alt={p.name} className="product-img" />
                
                {/* HOVER ICONS */}
                <div className="pet-hover-mask">
                  <button className="p-icon" onClick={() => dispatch(addToCart(p))} title="Add to Cart">
                    <FaPlus />
                  </button>
                  <div className="p-sep"></div>
                  <button className="p-icon" onClick={() => navigate("/cart")} title="Go to Cart">
                    <FaShoppingCart />
                  </button>
                </div>
              </div>

              <div className="pet-details">   
                <h4 className="p-name">{p.name}</h4>
                <div className="pet-stars">
                  <FaStar /><FaStar /><FaStar /><FaStar /><FaStar className="off" />
                </div>
                <p className="pet-price">₹{p.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* PAGINATION (1 2 3 >>) */}
        {totalPages > 1 && (
          <div className="pet-pagination">
            {[...Array(totalPages)].map((_, i) => {
              if (i < maxPageButtons) {
                return (
                  <button 
                    key={i} 
                    className={currentPage === i + 1 ? "active" : ""} 
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                );
              }
              return null;
            })}
            {totalPages > maxPageButtons && (
              <button className="next-btn" onClick={() => currentPage < totalPages && setCurrentPage(currentPage + 1)}>&raquo;</button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default PetShop;