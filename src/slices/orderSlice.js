import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  orderLoading: false,
  order: null,
  orders: [],
  totalPages: null,
  step: 1,
};

export const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    resetOrder(state, action) {
      state.step = 1;
      state.orderLoading = false;
      state.order = action.payload;
    },
    resetOrderList(state) {
      state.orderLoading = false;
      state.orders = [];
      state.totalPages = null;
    },
    setOrderLoading(state, action) {
      state.orderLoading = action.payload;
    },
    setOrder(state, action) {
      state.order = action.payload;
    },
    setOrders(state, action) {
      state.orders = action.payload;
    },
    setTotalPages(state, action) {
      state.totalPages = action.payload;
    },
    setStep(state, action) {
      state.step = action.payload;
    },
  },
});

export const {
  resetOrder,
  setOrderLoading,
  resetOrderList,
  setOrder,
  setOrders,
  setTotalPages,
  setStep,
} = orderSlice.actions;
export default orderSlice.reducer;
