// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   bookings: JSON.parse(localStorage.getItem("healthCheckupBookings")) || [],
// };

// const healthCheckupSlice = createSlice({
//   name: "healthCheckup",
//   initialState,
//   reducers: {
//     addHealthCheckupBooking: (state, action) => {
//       state.bookings.push(action.payload);
//       localStorage.setItem(
//         "healthCheckupBookings",
//         JSON.stringify(state.bookings)
//       );
//     },
//     clearHealthCheckupBookings: (state) => {
//   state.bookings = [];
// }

//   },
// });

// export const { addHealthCheckupBooking } = healthCheckupSlice.actions;
// export default healthCheckupSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: JSON.parse(localStorage.getItem("healthCheckupBookings")) || [],
};

const healthCheckupSlice = createSlice({
  name: "healthCheckup",
  initialState,

  reducers: {
    addHealthCheckupBooking: (state, action) => {
      state.bookings.push(action.payload);
      localStorage.setItem(
        "healthCheckupBookings",
        JSON.stringify(state.bookings)
      );
    },

    // ✅ ADD THIS
    clearHealthCheckupBookings: (state) => {
      state.bookings = [];
      localStorage.removeItem("healthCheckupBookings");
    },
  },
});

export const {
  addHealthCheckupBooking,
  clearHealthCheckupBookings,
} = healthCheckupSlice.actions;

export default healthCheckupSlice.reducer;
