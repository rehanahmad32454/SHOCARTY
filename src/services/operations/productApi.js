import toast from "react-hot-toast";
import { ProductEndPoints } from "../apis";
import { privateConnector, publicConnector } from "../apiConnectors";
import {
  resetProductList,
  setEditMode,
  setProduct,
  setProductLoading,
  setProducts,
  setTotal,
  setTotalPages,
} from "../../slices/productSlice";

const {
  ADDPRODUCT_API,
  GETPRODUCT_API,
  UPDATEPRODUCT_API,
  DELETEPRODUCT_API,
  GETALLPRODUCTS_API,
  GETHOMEDATA_API,
  SEARCHFILTER,
} = ProductEndPoints;

export const addProduct = (formData, navigate) => {
  return async (dispatch) => {
    try {
      dispatch(setProductLoading(true));
      const res = await privateConnector("POST", ADDPRODUCT_API, formData);
      dispatch(setProduct(res?.data?.data?.product));
      dispatch(setProductLoading(false));
      navigate("/dashboard/products");
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setProductLoading(false));
    }
  };
};

export const updateProduct = (formData, navigate) => {
  return async (dispatch) => {
    try {
      dispatch(setProductLoading(true));
      const res = await privateConnector("PATCH", UPDATEPRODUCT_API, formData);
      dispatch(setProductLoading(false));
      dispatch(setProduct(res?.data?.data?.product));
      navigate(-1);
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setProductLoading(false));
    }
  };
};

export const getProduct = (productId) => {
  return async (dispatch) => {
    try {
      dispatch(setProductLoading(true));
      const res = await privateConnector("POST", GETPRODUCT_API, { productId });
      dispatch(setProduct(res?.data?.data?.product));
      dispatch(setEditMode(true));
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setProductLoading(false));
    }
  };
};

export const getAllProducts = (search, page, limit) => {
  return async (dispatch) => {
    try {
      dispatch(setProductLoading(true));
      const res = await privateConnector(
        "POST",
        GETALLPRODUCTS_API,
        null,
        {},
        {
          search,
          page,
          limit,
        },
      );
      dispatch(setProducts(res.data.data.products));
      dispatch(setTotalPages(res.data.data.totalPages));
    } catch (error) {
      toast.error(error?.response?.data?.message);
      dispatch(resetProductList());
    } finally {
      dispatch(setProductLoading(false));
    }
  };
};

export const deleteProduct = async (productId) => {
  try {
    const res = await privateConnector("DELETE", DELETEPRODUCT_API, {
      productId,
    });
    toast.success(res?.data?.message);
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export const getHomePageData = async () => {
  try {
    const res = await publicConnector("GET", GETHOMEDATA_API);
    return res;
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export const getProducts = (
  search,
  categoryId,
  price_min,
  price_max,
  sort,
  page,
  limit,
) => {
  return async (dispatch) => {
    try {
      dispatch(setProductLoading(true));
      const res = await publicConnector(
        "POST",
        SEARCHFILTER,
        null,
        {},
        {
          search,
          categoryId,
          price_min,
          price_max,
          sort,
          page,
          limit,
        },
      );
      dispatch(setProducts(res.data.data.products));
      dispatch(setTotalPages(res.data.data.totalPages));
      dispatch(setTotal(res.data.data.total));
      dispatch(setProductLoading(false));
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setProductLoading(false));
    }
  };
};
