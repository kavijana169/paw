// import { createSlice } from "@reduxjs/toolkit";
// import vaccinationReducer from "./vaccinationSlice";  // correct path kudunga


// const initialState = {
//   bookings: JSON.parse(localStorage.getItem("vaccinationBookings")) || [],
// };

// const vaccinationSlice = createSlice({
//   name: "vaccination",
//   initialState,
//   reducers: {
//     addVaccinationBooking: (state, action) => {
//       state.bookings.push(action.payload);
//       localStorage.setItem(
//         "vaccinationBookings",
//         JSON.stringify(state.bookings)
//       );
//     },
//   },
// });

// export const { addVaccinationBooking } = vaccinationSlice.actions;
// export default vaccinationSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: JSON.parse(localStorage.getItem("vaccinationBookings")) || [],
};

const vaccinationSlice = createSlice({
  name: "vaccination",
  initialState,

  reducers: {
    // ✅ ADD booking
    addVaccinationBooking: (state, action) => {
      state.bookings.push(action.payload);
      localStorage.setItem(
        "vaccinationBookings",
        JSON.stringify(state.bookings)
      );
    },

    // ✅ ADD THIS (VERY IMPORTANT)
    clearVaccinationBookings: (state) => {
      state.bookings = [];
      localStorage.removeItem("vaccinationBookings");
    },
  },
});

// 👇 export BOTH actions
export const {
  addVaccinationBooking,
  clearVaccinationBookings,
} = vaccinationSlice.actions;

export default vaccinationSlice.reducer;
