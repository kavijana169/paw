// import React from "react";
// import { useSelector } from "react-redux";
// import "./ServiceBookings.css";
// import { useDispatch } from "react-redux";
// import { clearBookings } from "../../redexx/groombookingSlice";


// const ServiceBookings = () => {
//   const dispatch = useDispatch();

//   const grooming = useSelector(state => state.groombooking.bookings);
// const vaccination = useSelector(state => state.vaccination.bookings);
// const health = useSelector(state => state.healthCheckup.bookings);
// const petcare = useSelector(state => state.petcareBooking.bookings);

// // ⭐ merge all
// const bookings = [
//   ...grooming,
//   ...vaccination,
//   ...health,
//   ...petcare
// ];



//   // const bookings = useSelector(
//   //   state => state.groombooking.bookings
//   // );

//   return (
//     <div className="booking-page">
//       <h2>Your Grooming Bookings 🐾</h2>

//       {bookings.length === 0 ? (
//         <p>No bookings yet</p>
//       ) : (
//         bookings.map((b, index) => (
//           <div className="booking-card" key={index}>
//               <h4>{b.serviceType}</h4>   {/* ⭐ IMPORTANT */}
//          {/* <h4>{b.petName} ({b.petType})</h4> */}
// {/* <p><strong>Service:</strong> {b.serviceType}</p> */}

//             <p><strong>Mobile:</strong> {b.mobile}</p>
//             <p><strong>Email:</strong> {b.email}</p>

//             <p>Total: ₹{b.totalAmount}</p>
// {b.discount > 0 && (
//   <p>Discount: -₹{b.discount}</p>
// )}
// <p><strong>Payable: ₹{b.finalAmount}</strong></p>

//           </div>
//         ))
//       )}




//  {bookings.length > 0 && (
//   <button
//     className="clear-btn"
//     onClick={() => dispatch(clearBookings())}
//   >
//     Cancel Bookings
//   </button>
// )} 





//  <div className="service-booking-container">
//       <h2>Pet Care Service Bookings</h2>

//       {bookings.length === 0 ? (
//         <p>No bookings yet</p>
//       ) : (
//         bookings.map((b) => (
//           <div className="booking-card" key={b.id}>
//             <p><strong>Owner:</strong> {b.ownerName}</p>
//             <p><strong>Pet:</strong> {b.petName}</p>
//             <p><strong>Plan:</strong> {b.planType}</p>
//             <p><strong>Duration:</strong> {b.planValue}</p>
//             <p><strong>Date:</strong> {b.date}</p>
//             <p><strong>Mobile:</strong> {b.mobile}</p>
//             <p><strong>Email:</strong> {b.email}</p>
//           </div>
//         ))
//       )}
//     </div>


    
//     </div>
//   );
// };

// export default ServiceBookings;




import React from "react";
import { useSelector, useDispatch } from "react-redux";

import { clearBookings as clearGrooming } from "../../redexx/groombookingSlice";
import { clearVaccinationBookings } from "../../redexx/vaccinationSlice";
import { clearHealthCheckupBookings } from "../../redexx/healthCheckupSlice";
import { clearPetcareBookings } from "../../redexx/petcareBookingSlice";

import "./ServiceBookings.css";

const ServiceBookings = () => {
  const dispatch = useDispatch();

  const grooming = useSelector((state) => state.groombooking.bookings);
  const vaccination = useSelector((state) => state.vaccination.bookings);
  const health = useSelector((state) => state.healthCheckup.bookings);
  const petcare = useSelector((state) => state.petcareBooking.bookings);

  const bookings = [
    ...grooming,
    ...vaccination,
    ...health,
    ...petcare,
  ];

  const handleCancel = () => {
    dispatch(clearGrooming());
    dispatch(clearVaccinationBookings());
    dispatch(clearHealthCheckupBookings());
    dispatch(clearPetcareBookings());
  };

  return (
    <div className="booking-page">
      <h2>Service Bookings 🐾</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        <>
          {bookings.map((b, index) => (
            <div className="booking-card" key={index}>
              <h4>{b.serviceType}</h4>

              {b.petName && <p><b>Pet:</b> {b.petName}</p>}
              {b.ownerName && <p><b>Owner:</b> {b.ownerName}</p>}
              {b.petType && <p><b>Type:</b> {b.petType}</p>}
              {b.planValue && <p><b>Plan:</b> {b.planValue}</p>}
              {b.date && <p><b>Date:</b> {b.date}</p>}
              {b.time && <p><b>Time:</b> {b.time}</p>}
              {b.mobile && <p><b>Mobile:</b> {b.mobile}</p>}
              {b.email && <p><b>Email:</b> {b.email}</p>}
              {b.finalAmount && <p><b>Amount:</b> ₹{b.finalAmount}</p>}
            </div>
          ))}

          <button className="clear-btn" onClick={handleCancel}>
            Cancel Bookings
          </button>
        </>
      )}
    </div>
  );
};

export default ServiceBookings;
