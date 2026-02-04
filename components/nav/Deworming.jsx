import React , { useEffect } from "react";
import "./Deworming.css";

const Deworming = () => {

  useEffect(() => {
  const reveals = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    reveals.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 100) {
        el.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  return () => window.removeEventListener("scroll", revealOnScroll);
}, []);


  return (
    <div className="content-page ">

      {/* TOP IMAGES */}
  {/* TOP SCHEDULE BANNER */}
<div className="schedule-banner reveal">

  {/* HEADING */}
  <h1 className="schedule-heading">
     Deworming Schedule
  </h1>

  <div className="schedule-row">

    {/* LEFT IMAGE */}
    <img
      className="schedule-side-img reveal"
      src="https://i.pinimg.com/736x/20/c2/49/20c2496932202e461a338507b10abd7b.jpg"
      alt="Dog"
    />

    {/* CENTER CALENDAR */}
  {/* CENTER CALENDAR WITH ARROWS */}
<div className="calendar-flow">

  <div className="calendar-item">2<br /><span>weeks</span></div>
  <div className="arrow right"></div>

  <div className="calendar-item">4<br /><span>weeks</span></div>
  <div className="arrow right"></div>

  <div className="calendar-item">6<br /><span>weeks</span></div>
  <div className="arrow right"></div>

  <div className="calendar-item">8<br /><span>weeks</span></div>
  <div className="arrow down"></div>

 <div className="calendar-item">1<br /><span>year</span></div>

<div className="arrow left"></div>
  <div className="calendar-item">6<br /><span>months</span></div>
  

 

</div>


    {/* RIGHT IMAGE */}
    <img
      className="schedule-side-img cat reveal"
      src="https://i.pinimg.com/1200x/46/8f/a2/468fa2aa88c22192683588d611d47033.jpg"
      alt="Cat"
    />

  </div>
</div>


      <h2 className="dw reveal">🪱 Deworming – Why It Is Important</h2>

      {/* SECTION 1 */}
      <h3 className="dee reveal"> Why Pets Get Worms?</h3>

      <div className="list-item reveal">
        <img className="deli" src="https://cdn-icons-png.flaticon.com/512/616/616408.png" alt="" />
        <p>Pets play in soil and dirty places where worm eggs are present.</p>
      </div>

      <div className="list-item reveal">
        <img className="deli" src="https://cdn-icons-png.flaticon.com/512/1998/1998610.png" alt="" />
        <p>Puppies and kittens get worms from their mother’s milk.</p>
      </div>

      <div className="list-item reveal">
        <img className="deli" src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" alt="" />
        <p>Eating raw food or garbage can cause worm infection.</p>
      </div>

      {/* SECTION 2 */}
      <h3 className="dee reveal ">🐶 Why Deworming Is Needed for Dogs?</h3>

      <div className="list-item reveal">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/616/616554.png" alt="" />
        <p>Worms steal nutrients from your dog’s body.</p>
      </div>

      <div className="list-item reveal">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/2917/2917990.png" alt="" />
        <p>Puppies may become weak, thin, and inactive.</p>
      </div>

      {/* SECTION 3 */}
      <h3 className="dee reveal">🐱 Why Deworming Is Needed for Cats?</h3>

      <div className="list-item reveal ">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/616/616430.png" alt="" />
        <p>Cats easily catch worms grooming themselves.</p>
      </div>

      <div className="list-item reveal ">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/1998/1998627.png" alt="" />
        <p>Indoor cats also need deworming.</p>
      </div>

      {/* SECTION 4 */}
      <h3 className="dee reveal">🩺 Benefits of Regular Deworming</h3>

      <div className="list-item  reveal ">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/3050/3050525.png" alt="" />
        <p>Keeps pets active and playful.</p>
      </div>

      <div className="list-item reveal">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/2966/2966488.png" alt="" />
        <p>Ensures long and healthy life for pets.</p>
      </div>
      
      <div className="list-item reveal">
        <img className="del" src="https://cdn-icons-png.flaticon.com/512/2966/2966488.png" alt="" />
        <p>Ensures long and healthy life for pets.</p>
      </div>


    </div>
  );
};

export default Deworming;
