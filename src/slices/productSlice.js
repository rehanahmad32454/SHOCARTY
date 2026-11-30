import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  product: null,
  editMode: false,
  products: [],
  productLoading: false,
  totalPages: null,
  total: null,
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    resetProductForm(state) {
      state.product = null;
      state.editMode = false;
      state.productLoading = false;
    },
    resetProductList(state) {
      state.products = [];
      state.totalPages = null;
      state.productLoading = false;
      state.total = null;
    },
    setProduct(state, action) {
      state.product = action.payload;
    },
    setEditMode(state, action) {
      state.editMode = action.payload;
    },
    setProducts(state, action) {
      state.products = action.payload;
    },
    setTotalPages(state, action) {
      state.totalPages = action.payload;
    },
    setProductLoading(state, action) {
      state.productLoading = action.payload;
    },
    setTotal(state, action) {
      state.total = action.payload;
    },
  },
});

export const {
  setProduct,
  resetProductList,
  resetProductForm,
  setEditMode,
  setProducts,
  setTotalPages,
  setProductLoading,
  setTotal,
} = productSlice.actions;

export default productSlice.reducer;
