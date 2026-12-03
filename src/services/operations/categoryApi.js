import toast from "react-hot-toast";
import { CategoryEndPoints } from "../apis";
import { privateConnector, publicConnector } from "../apiConnectors";
import {
  resetCategoryForm,
  setcategory,
  setCategoryLoading,
  setEditCategory,
} from "../../slices/categorySlice";

const {
  GETALLCATEGORY_API,
  GETCATEGORY_API,
  ADDCATEGORY_API,
  EDITCATEGORY_API,
  DELETECATEGORY_API,
} = CategoryEndPoints;

export const getCategories = async (search) => {
  try {
    const res = await privateConnector(
      "GET",
      GETALLCATEGORY_API,
      null,
      {},
      { search },
    );
    return res;
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export function addCategory(formData, navigate) {
  return async (dispatch) => {
    try {
      dispatch(setCategoryLoading(true));
      const res = await privateConnector("POST", ADDCATEGORY_API, formData);
      dispatch(setCategoryLoading(false));
      toast.success(res?.data?.message);
      navigate("/dashboard/categories");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setCategoryLoading(false));
    }
  };
}

export function getCategory(categoryId) {
  return async (dispatch) => {
    try {
      dispatch(setCategoryLoading(true));
      const res = await publicConnector("POST", GETCATEGORY_API, {
        categoryId,
      });
      dispatch(setcategory(res?.data?.data?.category));
      dispatch(setEditCategory(true));
      dispatch(setCategoryLoading(false));
    } catch (error) {
      resetCategoryForm();
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setCategoryLoading(false));
    }
  };
}

export function updateCategory(formData, navigate) {
  return async (dispatch) => {
    try {
      dispatch(setCategoryLoading(true));
      const res = await privateConnector("PATCH", EDITCATEGORY_API, formData);
      dispatch(setcategory(res?.data?.data?.category));
      dispatch(setEditCategory(true));
      dispatch(setCategoryLoading(false));
      toast.success(res?.data?.message);
      navigate(-1);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setCategoryLoading(false));
    }
  };
}

export const deleteCategory = async (categoryId) => {
  try {
    const res = await privateConnector("DELETE", DELETECATEGORY_API, {
      categoryId,
    });
    toast.success(res?.data?.message);
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};
