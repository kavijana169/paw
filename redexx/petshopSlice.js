import { createSlice } from "@reduxjs/toolkit";

const petshopSlice = createSlice({
  name: "petshop",
  initialState: {
    products: [],
    orders: [],
    status: "idle",
  },
  reducers: {
    // Orders save panna
    placeOrder(state, action) {
      state.orders.push(action.payload);
      localStorage.setItem("orders", JSON.stringify(state.orders));
    },
    // LocalStorage-la irunthu load panna
    loadOrders(state) {
      const saved = JSON.parse(localStorage.getItem("orders"));
      if (saved) {
        state.orders = saved;
      }
    },
    // Products set panna
    setProducts(state, action) {
      state.products = action.payload;
    }
  },
});

export const { placeOrder, loadOrders, setProducts } = petshopSlice.actions;
export default petshopSlice.reducer;