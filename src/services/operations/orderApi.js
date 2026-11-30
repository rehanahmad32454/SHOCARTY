import toast from "react-hot-toast";
import {
  setOrder,
  setOrderLoading,
  setOrders,
  setTotalPages,
} from "../../slices/orderSlice";
import { OrderEndPoints } from "../apis";
import { razorPayLogo } from "../../assets/Logo/razorPayLogo";
import { privateConnector } from "../apiConnectors";
import { resetCart } from "../../slices/cartSlice";

const {
  GETORDERS_API,
  GETORDER_API,
  PLACEORDER_API,
  UPDATEORDERSTATUS_API,
  CANCELORDER_API,
  MARKPAYMENTFAILED_API,
  VERIFYPAYMENT_API,
} = OrderEndPoints;

export const getOrders = (search, page, limit) => {
  return async (dispatch) => {
    try {
      dispatch(setOrderLoading(true));
      const res = await privateConnector(
        "POST",
        GETORDERS_API,
        null,
        {},
        {
          search,
          page,
          limit,
        },
      );
      dispatch(setOrders(res?.data?.data?.orders));
      dispatch(setTotalPages(res?.data?.data?.totalPages));
      dispatch(setOrderLoading(false));
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setOrderLoading(false));
    }
  };
};

export const getOrder = (orderId) => {
  return async (dispatch) => {
    try {
      dispatch(setOrderLoading(true));
      const res = await privateConnector("POST", GETORDER_API, { orderId });
      dispatch(setOrder(res?.data?.data));
      dispatch(setOrderLoading(false));
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setOrderLoading(false));
    }
  };
};

export const updateOrderStatus = async (orderId, orderStatus) => {
  try {
    const res = await privateConnector("POST", UPDATEORDERSTATUS_API, {
      orderId,
      orderStatus,
    });
    toast.success(res?.data?.message);
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export const cancelUserOrder = async (orderId) => {
  try {
    const res = await privateConnector("POST", CANCELORDER_API, {
      orderId,
    });
    toast.success(res?.data?.message);
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export const placeOrder = (data, navigate) => {
  return async (dispatch) => {
    const toastId = toast.loading("Placing order...");
    try {
      const res = await privateConnector("POST", PLACEORDER_API, data);
      const razorPayOrder = res?.data?.data?.razorPayOrder;
      if (!razorPayOrder) {
        toast.success(res?.data?.message);
        navigate("/orders");
        dispatch(resetCart());
        return;
      }
      const loaded = await loadScript(
        "https://checkout.razorpay.com/v1/checkout.js",
      );
      if (!loaded) {
        toast.error("Razorpay SDK failed");
        return;
      }
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: razorPayOrder.amount,
        currency: razorPayOrder.currency,
        order_id: razorPayOrder.id,
        name: "Shocarty",
        description: "Shocarty Order Payment",
        image: razorPayLogo,
        prefill: {
          name: data?.fullName || "",
          contact: data?.contactNumber || "",
        },
        theme: {
          color: "#008000",
        },
        handler: function (response) {
          verifyPayment(response, res?.data?.data?.orderId, navigate, dispatch);
        },
      };
      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", async function () {
        toast.error("Payment failed");
        await privateConnector("POST", MARKPAYMENTFAILED_API, {
          orderId: res.data.data.orderId,
        });
      });
      rzp.open();
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      toast.dismiss(toastId);
    }
  };
};

export const verifyPayment = async (response, orderId, navigate, dispatch) => {
  const toastId = toast.loading("Verifying payment...");
  try {
    const res = await privateConnector("POST", VERIFYPAYMENT_API, {
      ...response,
      orderId,
    });
    toast.success(res?.data?.message);
    dispatch(resetCart());
    navigate("/orders");
  } catch (error) {
    toast.error(error?.response?.data?.message);
  } finally {
    toast.dismiss(toastId);
  }
};
