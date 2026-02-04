import React from 'react';
import './About.css';
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaGithub, FaDribbble,  FaCaretRight } from 'react-icons/fa';



  


const About = () => {
     const navigate = useNavigate();

    const advisorsData = [
    { id: 1, name: "Ahin Xian", role: "Professor Nutrition", img: "https://i.pinimg.com/736x/47/30/81/4730819c162ccc7cddf0462443b5bd3d.jpg" },
    { id: 2, name: "Phillip Doe", role: "Pet Training", img: "https://i.pinimg.com/474x/dc/1d/54/dc1d54d9732374bcd5d7ae145ac3e7d5.jpg" },
    { id: 3, name: "Jonathan Howatt", role: "Pet Doctor", img: "https://i.pinimg.com/1200x/79/b9/08/79b9080158f82952bfa61a862bc82400.jpg" },
    { id: 4, name: "Alisa Katherine", role: "Stylist Master", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974" }
  ];
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Nalla smooth-ah mela pogum
    });
  };

  return (
    <div className='body'>
    <section className="about-banner">
      <div className="about-banner-content">
        <h1>ABOUT US</h1>
        <div className="breadcrumb">
          <span>You are here:</span>
          <span className="separator">/</span>
          <a href="/">Home</a>
          <span className="separator">/</span>
          <span className="current">About Us</span>
        </div>
      </div>
    </section>

     {/* --2nd--- */}


    <section className="welcome-container">
      {/* Right Side Background Paw Image */}
      <div className="welcome-content">
        
        {/* LEFT SIDE - Staggered Image Grid */}
        <div className="image-grid-container scroll-left">
          <div className="grid-item item-1">
            <img src="https://i.pinimg.com/736x/db/e9/a2/dbe9a2d8dcf5bf4c61ddfdded6d3145f.jpg" alt="Pet" />
            <div className="hover-text">Sarah with her friend</div>
          </div>
          <div className="grid-item item-2">
            <img src="https://i.pinimg.com/736x/fc/bd/77/fcbd7731a25e2fa95bc061f1fcb94994.jpg" alt="Pet" />
            <div className="hover-text">Kitty Love</div>
          </div>
          <div className="grid-item item-3">
            <img src="https://i.pinimg.com/736x/63/fa/ea/63faeac28b0ba1b16bac83d787e9a92e.jpg" alt="Pet" />
            <div className="hover-text">Puppy Love </div>
          </div>
          {/* Bulldog image shifted under Puppy Love */}
          <div className="grid-item item-4">
            <img src="https://i.pinimg.com/736x/24/c3/63/24c363a7f3df9c939443b2e8301b3351.jpg" alt="Pet" />
            <div className="hover-text">Enzo with her friend</div>
          </div>
        </div>

        {/* RIGHT SIDE - Content */}
        <div className="text-container scroll-right">
          <div className="tagline">
            <span className="orange-dash"></span>
            YOU NEED A FRIEND?
          </div>
          
          <h2 className="welcome-title">
            WELCOME TO <span className="pethub-highlight">
              PAWZY
              <svg className="brush-svg" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M5 15 Q 50 5 95 15" stroke="#B09FE2" strokeWidth="4" fill="transparent" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          
          <p className="description">
           𝘗𝘦𝘵𝘊𝘢𝘳𝘦 𝘰𝘧𝘧𝘦𝘳𝘴 𝘤𝘰𝘮𝘱𝘳𝘦𝘩𝘦𝘯𝘴𝘪𝘷𝘦, 𝘩𝘪𝘨𝘩-𝘲𝘶𝘢𝘭𝘪𝘵𝘺 𝘱𝘳𝘰𝘥𝘶𝘤𝘵𝘴 𝘢𝘯𝘥 𝘴𝘦𝘳𝘷𝘪𝘤𝘦𝘴 𝘵𝘰 𝘬𝘦𝘦𝘱 𝘱𝘦𝘵𝘴 𝘩𝘢𝘱𝘱𝘺 𝘢𝘯𝘥 𝘩𝘦𝘢𝘭𝘵𝘩𝘺, 𝘸𝘪𝘵𝘩 𝘰𝘱𝘵𝘪𝘰𝘯𝘴 𝘪𝘯𝘤𝘭𝘶𝘥𝘪𝘯𝘨 𝘯𝘶𝘵𝘳𝘪𝘵𝘪𝘰𝘶𝘴 𝘧𝘰𝘰𝘥, 𝘵𝘰𝘺𝘴, 𝘢𝘯𝘥 𝘨𝘳𝘰𝘰𝘮𝘪𝘯𝘨. 𝘚𝘦𝘳𝘷𝘪𝘤𝘦𝘴 𝘰𝘧𝘵𝘦𝘯 𝘧𝘦𝘢𝘵𝘶𝘳𝘦 𝘪𝘯-𝘴𝘵𝘰𝘳𝘦 𝘴𝘩𝘰𝘱𝘱𝘪𝘯𝘨, 𝘦𝘹𝘱𝘦𝘳𝘵 𝘷𝘦𝘵𝘦𝘳𝘪𝘯𝘢𝘳𝘺 𝘤𝘢𝘳𝘦, 𝘢𝘯𝘥 𝘣𝘰𝘢𝘳𝘥𝘪𝘯𝘨 𝘧𝘰𝘳 𝘥𝘰𝘨𝘴 𝘢𝘯𝘥 𝘤𝘢𝘵𝘴.
          </p>
 
          <button className="get-started-btn">
            GET STARTED <span>→</span>
          </button>
        </div>

      </div>
    </section>



    {/* --3rd-- */}



    <section className="advisors-section">
      <div className="advisors-header scroll-animate">
        <div className="header-left">
          <div className="advisor-tag">
            <span className="orange-line"></span>
            WE ARE EXPERT
          </div>
          <h2 className="advisor-title">MEET OUR ADVISORS</h2>
          <p className="advisor-desc">
            "Meet Our Pet Advisor" is designed to build trust and authority by introducing the experts behind a pet-focused brand, such as a veterinary clinic, pet food company, or pet service provider. 
          </p>
        </div>
        <div className="header-right">
          <button className="career-btn" onClick={() => navigate("/contact")}>CAREER WITH US</button>
        </div>
      </div>

      <div className="advisors-grid">
        {advisorsData.map((person) => (
          <div key={person.id} className="advisor-card scroll-animate">
            <div className="image-wrapper">
              <img src={person.img} alt={person.name} />
              <div className="info-box">
                <h4>{person.name}</h4>
                <p>{person.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>



    {/* ----4th---- */}


  {/* ----4th Section: Unique About Footer---- */}
<footer className="abt-footer-wrapper scroll-animate">
  <div className="abt-footer-inner">
    <div className="abt-footer-main">
      
      {/* Col 1: Logo & Contact */}
      <div className="abt-footer-col abt-contact-col">
        <div className="abt-navbar-brand" onClick={() => { navigate("/"); scrollToTop(); }}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/1076/1076928.png" 
            alt="paw" 
            className="abt-paw-icon" 
          />
          <span className="abt-brand-name">ραωƶყ</span>
        </div>
        <ul className="abt-contact-list">
          <li><FaMapMarkerAlt className="abt-icon" /> <span>1244 King Street, Behind Alis Steet, Melbourne, Australia.</span></li>
          <li><FaPhoneAlt className="abt-icon" /> <span>1-700-345-6789<br/>1-800-345-6789</span></li>
          <li><FaEnvelope className="abt-icon" /> <span>info@pawzy.com</span></li>
        </ul>
      </div>

      {/* Col 2: About Us */}
      <div className="abt-footer-col">
        <h3 className="abt-footer-title">About Us</h3>
        <ul className="abt-link-list">
          <li><a onClick={() => navigate("/")} ><FaCaretRight className="abt-arrow" /> Website</a></li>
          <li><a onClick={() => navigate("/about")}><FaCaretRight className="abt-arrow" /> About</a></li>
          <li><a onClick={() => navigate("/petshop")}><FaCaretRight className="abt-arrow" /> Shops</a></li>
          <li><a onClick={() => navigate("/contact")}><FaCaretRight className="abt-arrow" /> Contact</a></li>
            <li><a onClick={() => navigate("/ordersummary")}><FaCaretRight className="abt-arrow" />Order</a></li>
        </ul>
      </div>

      {/* Col 3: Find Courses */}
      <div className="abt-footer-col">
        <h3 className="abt-footer-title">Find Services</h3>
        <ul className="abt-link-list">
          <li><a onClick={() => navigate("/vaccination")}><FaCaretRight className="abt-arrow" /> Vaccination</a></li>
          <li><a onClick={() => navigate("/healthcheckup")}><FaCaretRight className="abt-arrow" /> Health Checkup</a></li>
          <li><a onClick={() => navigate("/grooming")}><FaCaretRight className="abt-arrow" /> Grooming</a></li>
          <li><a onClick={() => navigate("/petcare")}><FaCaretRight className="abt-arrow" /> Wellnesscare</a></li>
        </ul>
      </div>

      {/* Col 4: Support */}
      <div className="abt-footer-col">
        <h3 className="abt-footer-title">Support</h3>
        <ul className="abt-link-list">
          <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }}><FaCaretRight className="abt-arrow" /> Forums</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }}><FaCaretRight className="abt-arrow" /> FAQs</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }}><FaCaretRight className="abt-arrow" /> Terms of Use</a></li>
        </ul>
      </div>

      {/* Col 5: Follow Us */}
      <div className="abt-footer-col">
        <h3 className="abt-footer-title">Follow Us</h3>
        <ul className="abt-social-links">
          <li><a href="#"><FaFacebookF /> Facebook</a></li>
          <li><a href="#"><FaTwitter /> Twitter</a></li>
          <li><a href="#"><FaGithub /> Github</a></li>
          <li><a href="#"><FaDribbble /> Dribbble</a></li>
        </ul>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="abt-footer-bottom">
      <div className="abt-copyright">
        © Pawzy 2026
      </div>
      <div className="abt-bottom-nav">
        <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>Term of Use</a>
        <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>Privacy Policy</a>
        <a href="#" onClick={(e) => { e.preventDefault(); scrollToTop(); }}>How to</a>
      </div>
    </div>
  </div>
</footer>

    </div>
   
  );
};

export default About;