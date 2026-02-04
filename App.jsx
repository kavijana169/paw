import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

import GlobalLoader from "./components/GlobalLoader";
import HomePage from "./components/nav/HomePage";
import PetShop from "./components/nav/PetShop";
  import Nav from './components/nav/Nav';
 import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Grooming from './components/nav/Grooming';
import Adoption from './components/nav/Adoption';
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
import ScrollToTop from "./components/ScrollToTop";


function App() {
  const loading = useSelector((state) => state.loader.loading);

  return (
    <>
      {loading && <GlobalLoader />}

      <BrowserRouter>
        <Routes>
        <Route path='pawzyclinic' element={<PawzyClinic />} />
          <Route path="/grooming" element={<Grooming />} />
          <Route path="/adoption" element={<Adoption />} />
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
          <Route path='/' element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
