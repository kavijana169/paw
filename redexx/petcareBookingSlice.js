import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookings: JSON.parse(localStorage.getItem("petcareBookings")) || [],
};

const petcareBookingSlice = createSlice({
  name: "petcareBooking",
  initialState,
  reducers: {
    addPetcareBooking: (state, action) => {
      state.bookings.push(action.payload);
      localStorage.setItem(
        "petcareBookings",
        JSON.stringify(state.bookings)
      );
    },
    clearPetcareBookings: (state) => {
      state.bookings = [];
      localStorage.removeItem("petcareBookings");
    },
  },
});

export const {
  addPetcareBooking,
  clearPetcareBookings,
} = petcareBookingSlice.actions;

export default petcareBookingSlice.reducer;
