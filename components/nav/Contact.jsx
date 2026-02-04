import React, { useState, useEffect } from 'react';
import './Contact.css';
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaGithub, FaCaretRight, FaPaperPlane ,FaDribbble} from 'react-icons/fa';

const Contact = () => {
    const navigate = useNavigate();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Form data state
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        subject: '',
        message: ''
    });

    // Input change handle panna
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // 2. Math Quiz states - Intha lines irukanu check pannunga (Line 129, 133, 134 fix)
    const [mathQuiz, setMathQuiz] = useState({ num1: 0, num2: 0 });
    const [userAnswer, setUserAnswer] = useState('');

    // 3. Numbers generate panna function
    const generateQuiz = () => {
        setMathQuiz({
            num1: Math.floor(Math.random() * 10) + 1,
            num2: Math.floor(Math.random() * 10) + 1
        });
        setUserAnswer('');
    };

    // 4. Page load aagum pothu quiz start panna
    useEffect(() => {
        generateQuiz();
    }, []);



    // Submit panni Local Storage-la save panna
    const handleSubmit = (e) => {
        e.preventDefault();
        // Captcha Check: Answer thappa iruntha ingaye block aagidhum
        if (parseInt(userAnswer) !== (mathQuiz.num1 + mathQuiz.num2)) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Sorry Filled All',
                confirmButtonColor: '#c6955b'
            });
            generateQuiz();
            return; // Inga 'return' panrathala thaan data save aagathu
        }
        // Answer correct-ah iruntha mattum thaan inga varum
        const existingData = JSON.parse(localStorage.getItem('userMessages') || '[]');
        existingData.push(formData);
        localStorage.setItem('userMessages', JSON.stringify(existingData));

        Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Successfully Send Message....!',
            confirmButtonColor: '#c6955b'
        });

        // 1. Subject validation (Neenga kettapadi)
        if (!formData.subject.trim()) {
            Swal.fire({
                icon: 'warning',
                title: 'Oops...',
                text: 'Subject Compulsory Filled',
                confirmButtonColor: '#c6955b'
            });
            return;
        }


        // 2. Captcha validation
        if (parseInt(userAnswer) !== (mathQuiz.num1 + mathQuiz.num2)) {
            Swal.fire({
                icon: 'error',
                title: 'Oops!',
                text: 'Captcha Answer Wrong :-( ',
                confirmButtonColor: '#c6955b'
            });
            generateQuiz(); // Thappa iruntha captcha refresh aagum
            return;
        }

        // 4. Success Alert and THEN Reset
        Swal.fire({
            icon: 'success',
            title: 'Success',
            text: ' Successfully Send Message....!',
            confirmButtonColor: '#c6955b'
        }).then((result) => {
            /* User "OK" click panna apram mattum thaan ithu nadakkum */
            if (result.isConfirmed) {
                // Form fields-ai empty aaka
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    subject: '',
                    message: ''
                });
                // Captcha-vai refresh panni empty aaka
                generateQuiz();
            }
        });


        // Pazhaya data-vai eduthu puthiya data-vai add pannanum
        const existingMessages = JSON.parse(localStorage.getItem('userMessages') || '[]');
        existingMessages.push(formData);

        // Local storage-la save pannuvom
        localStorage.setItem('userMessages', JSON.stringify(existingMessages));


        // Form-ai reset panna
        setFormData({ firstName: '', lastName: '', email: '', subject: '', message: '' });
    };

    return (
        <div className='contact-page-body'>
            {/* --- Section 1: Contact Banner --- */}
            <section className="contact-banner">
                <div className="contact-banner-content">
                    <h1>CONTACT US</h1>
                    <div className="contact-breadcrumb">
                        <span>You are here:</span>
                        <span className="contact-separator">/</span>
                        <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }}>Home</a>
                        <span className="contact-separator">/</span>
                        <a href="/about" onClick={(e) => { e.preventDefault(); navigate("/about"); }}>About Us</a>
                        <span className="contact-separator">/</span>
                        <a href="/about" onClick={(e) => { e.preventDefault(); navigate("/petshop"); }}>PetShop</a>
                        <span className="contact-separator">/</span>
                        <a href="/about" onClick={(e) => { e.preventDefault(); navigate("/ordersummary"); }}>Orders</a>
                        <span className="contact-separator">/</span>
                        <span className="contact-current">Contact Us</span>
                    </div>
                </div>
            </section>

            {/* Section 2: Google Map Section */}
            <section className="contact-map-section">
                <div className="map-container">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125322.5134688553!2d76.88483286798547!3d11.013957787970114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1770212107888!5m2!1sen!2sin"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        title="Pawzy Location"
                    ></iframe>
                </div>
            </section>


            {/* Section 3: get in touch  Section */}
            <section className="git-section">
                <div className="git-container">
                    <div className="git-left">
                        <h2 className="git-title">GET IN TOUCH</h2>
                        <p className="git-desc"> "Get in Touch" for a pet website should be warm, trustworthy, and encourage immediate action, such as booking a service or asking a question.</p>

                        <div className="git-info-row">
                            <div className="info-item">
                                <FaPaperPlane className="git-icon" />
                                <div className="info-text">
                                    <h3>LOCATION</h3>
                                    <p>121 King Street, Coimbatore<br />Tamil Nadu, India</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <FaPhoneAlt className="git-icon" />
                                <div className="info-text">
                                    <h3>CALL US</h3>
                                    <p>Phone: (1005) 5999 4446<br />Email: support@pawzy.com</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="git-right">
                        <form className="git-form" onSubmit={handleSubmit}>
                            <div className="git-form-row">
                                <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} required />
                                <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} required />
                            </div>
                            <div className="git-form-row">
                                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                                <input type="text" name="subject" placeholder="Subject" value={formData.subject} onChange={handleChange} />
                            </div>
                            <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} required></textarea>

                            <div className="captcha-container">
                                <label>{mathQuiz.num1} + {mathQuiz.num2} = ?</label>
                                <input
                                    type="number"
                                    value={userAnswer}
                                    onChange={(e) => setUserAnswer(e.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="git-btn">SEND MESSAGE</button>
                        </form>
                    </div>
                </div>
            </section>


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

export default Contact;