import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartLoading: false,
  cart: null,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCartLoading(state, action) {
      state.cartLoading = action.payload;
    },
    setCart(state, action) {
      state.cart = action.payload;
    },
    resetCart(state) {
      state.cartLoading = false;
      state.cart = null;
    },
  },
});

export const { setCartLoading, setCart, resetCart } = cartSlice.actions;
export default cartSlice.reducer;
