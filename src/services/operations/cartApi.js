import toast from "react-hot-toast";
import { resetCart, setCart, setCartLoading } from "../../slices/cartSlice";
import { privateConnector } from "../apiConnectors";
import { CartEndPoints } from "../apis";

const { ADDTOCART_API, GETCARTITEMS_API, UPDATECART_API, EMPTYCART_API } =
  CartEndPoints;

export function getCartDetails() {
  return async (dispatch) => {
    try {
      dispatch(setCartLoading(true));
      const res = await privateConnector("GET", GETCARTITEMS_API);
      dispatch(setCart(res?.data?.data?.cart));
    } catch (error) {
      dispatch(resetCart());
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setCartLoading(false));
    }
  };
}

export async function addToCart(productId) {
  const toastId = toast.loading("Loading...");
  try {
    const res = await privateConnector("POST", ADDTOCART_API, {
      productId,
    });
    toast.success(res?.data?.message);
    return res;
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  } finally {
    toast.dismiss(toastId);
  }
}

export async function updateCartItem(itemId, quantity) {
  try {
    const res = await privateConnector("PATCH", UPDATECART_API, {
      cartItemId: itemId,
      quantity,
    });
    return res;
  } catch (error) {
    toast.error(error?.response?.data?.message);
  }
}

export async function clearCart() {
  const toastId = toast.loading("Loading...");
  try {
    const res = await privateConnector("DELETE", EMPTYCART_API);
    toast.success(res?.data?.message);
    return res;
  } catch (error) {
    throw error;
  } finally {
    toast.dismiss(toastId);
  }
}
