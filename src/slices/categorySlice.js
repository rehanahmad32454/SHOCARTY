import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  category: null,
  categories: [],
  editCategory: false,
  categoryLoading: false,
};

export const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    resetCategoryForm(state) {
      state.category = null;
      state.editCategory = false;
      state.categoryLoading = false;
    },
    resetCategories(state) {
      state.categories = [];
      state.editCategory = false;
    },
    setcategory(state, action) {
      state.category = action.payload;
    },
    setCategories(state, action) {
      state.categories = action.payload;
    },
    setEditCategory(state, action) {
      state.editCategory = action.payload;
    },
    setCategoryLoading(state, action) {
      state.categoryLoading = action.payload;
    },
  },
});

export const {
  resetCategoryForm,
  resetCategories,
  setcategory,
  setCategories,
  setEditCategory,
  setCategoryLoading,
} = categorySlice.actions;
export default categorySlice.reducer;
