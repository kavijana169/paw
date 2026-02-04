// import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   bookings: JSON.parse(localStorage.getItem("groomBookings")) || []
// };

// const groombookingSlice = createSlice({
//   name: "groombooking",
//   initialState,
//   reducers: {
//     addBooking: (state, action) => {
//       state.bookings.push(action.payload);

//       // save to localStorage
//       localStorage.setItem(
//         "groomBookings",
//         JSON.stringify(state.bookings)
//       );
//     }
//   }
// });

// export const { addBooking } = groombookingSlice.actions;
// export default groombookingSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

// 🔹 Load from localStorage
const savedBookings = localStorage.getItem("groomBookings")
  ? JSON.parse(localStorage.getItem("groomBookings"))
  : [];

const groombookingSlice = createSlice({
  name: "groombooking",
  // initialState: {
  //   bookings: savedBookings
  // },
  initialState: {
  bookings: []
},
  reducers: {
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
      localStorage.setItem(
        "groomBookings",
        JSON.stringify(state.bookings)
      );
    },

    // ✅ ADD THIS (DELETE ALL BOOKINGS)
    clearBookings: (state) => {
      state.bookings = [];
      localStorage.removeItem("groomBookings");
    }
  }
});

export const { addBooking, clearBookings } =
  groombookingSlice.actions;

export default groombookingSlice.reducer;
