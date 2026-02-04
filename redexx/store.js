
import { configureStore } from "@reduxjs/toolkit";

import groombookingReducer from "./groombookingSlice";
import vaccinationReducer from "./vaccinationSlice";
import healthCheckupReducer from "./healthCheckupSlice";
import petcareBookingReducer from "./petcareBookingSlice";
import petshopReducer from "./petshopSlice";
import cartReducer from "./cartSlice";
import surgeryReducer from "./surgerySlice";
import dewormingReducer from "./dewormingSlice";
import loaderReducer from "./loaderSlice";


export const store = configureStore({
  reducer: {
    groombooking: groombookingReducer,
    vaccination: vaccinationReducer,
    healthCheckup: healthCheckupReducer,
    petcareBooking: petcareBookingReducer,
    petshop: petshopReducer,
    cart: cartReducer,
    surgery: surgeryReducer,
    deworming: dewormingReducer,
    loader: loaderReducer,
  },
});

export default store;
