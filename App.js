import './App.css';
import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from 'react-router-dom';

// Components
import Nav from './components/nav/Nav';
import GlobalLoader from "./components/GlobalLoader";
import HomePage from './components/nav/HomePage';
import ScrollToTop from "./components/ScrollToTop";
import Grooming from './components/nav/Grooming';
import PhotoShoot from './components/nav/PhotoShoot';
import Cart from './components/nav/Cart';
import Checkout from './components/nav/Checkout';
import OrderSummary from './components/nav/OrderSummary';
import Vaccination from './components/nav/Vaccination';
import HealthCheckup from './components/nav/HealthCheckup';
import Deworming from './components/nav/Deworming';
import ServiceBookings from './components/nav/ServiceBookings';
import SigninGoogle from './components/Authentication/SigninGoogle';
import SignupWithEmail from './components/Authentication/SignupWithEmail';
import PetCare from './components/nav/PetCare';
import PetcareBooking from './components/nav/PetcareBooking';
import PetShop from './components/nav/PetShop';
import PetshopBooking from './components/nav/PetshopBooking';
import PawzyClinic from './components/nav/PawzyClinic';
import SurgeryPage from './components/nav/SurgeryPage';
import About from './components/nav/About';
import Contact from './components/nav/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  // 1. Loader Logic
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); 
    return () => clearTimeout(timer);
  }, []);

  // 2. Scroll Animation Logic
  useEffect(() => {
    if (loading) return; // Loader irukkum pothu observer run aagathu

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll(".scroll-animate, .scroll-left, .scroll-right");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [loading]);

  // 3. Early Return for Loader
  if (loading) {
    return <GlobalLoader />;
  }

  // 4. Main UI
  return (
    <div>
      <BrowserRouter>
        <ScrollToTop />
        <Nav />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/pawzyclinic' element={<PawzyClinic />} />
          <Route path="/grooming" element={<Grooming />} />
          <Route path="/photoshoot" element={<PhotoShoot />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='/ordersummary' element={<OrderSummary />} />
          <Route path='/vaccination' element={<Vaccination />} />
          <Route path="/healthcheckup" element={<HealthCheckup />} />
          <Route path='/servicebookings' element={<ServiceBookings />} />
          <Route path='/signingoogle' element={<SigninGoogle />} />
          <Route path='/signupwithemail' element={<SignupWithEmail />} />
          <Route path='/petcare' element={<PetCare />} />
          <Route path='/petcarebooking' element={<PetcareBooking />} />
          <Route path='/petshop' element={<PetShop />} />
          <Route path='/petshopbooking' element={<PetshopBooking />} />
          <Route path='/surgerypage' element={<SurgeryPage />} />
          <Route path='/deworming' element={<Deworming />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App; // 🔥 Ippo ithu correct-ah top level-la iruku.