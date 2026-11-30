import toast from "react-hot-toast";
import {
  setLoading,
  setLoginLoading,
  setSignupData,
  setUser,
} from "../../slices/authSlice";
import { privateConnector, publicConnector } from "../apiConnectors";
import { AuthEndpoints } from "../apis";
import { initializeCsrf } from "../axios";
const {
  SENDOTP_API,
  LOGIN_API,
  SIGNUP_API,
  LOGOUT_API,
  VERIFYRESETTOKEN_API,
  RESETPASSWORDTOKEN_API,
  CHANGEPASSWORD_API,
  BLOCKUSER_API,
  UNBLOCKUSER_API,
} = AuthEndpoints;

export function sendOtp(email, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const res = await publicConnector("POST", SENDOTP_API, { email });
      toast.success(res?.data?.message);
      navigate("/verify-email");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
      toast.dismiss(toastId);
    }
  };
}

export function login(email, password, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoginLoading(true));
    try {
      const res = await publicConnector("POST", LOGIN_API, { email, password });
      toast.success(res?.data?.message);
      dispatch(setUser(res?.data?.data?.user));
      initializeCsrf();
      localStorage.setItem("user", JSON.stringify(res?.data?.data?.user));
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoginLoading(false));
      toast.dismiss(toastId);
    }
  };
}

export function signUp(
  firstName,
  lastName,
  email,
  password,
  role,
  otp,
  navigate,
) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const res = await publicConnector("POST", SIGNUP_API, {
        firstName,
        lastName,
        email,
        password,
        role,
        otp,
      });
      toast.success(res?.data?.message);
      dispatch(setSignupData(null));
      sessionStorage.removeItem("signupData");
      navigate("/");
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
      toast.dismiss(toastId);
    }
  };
}

export function resetToken(email, setEmailSent) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const res = await publicConnector("POST", RESETPASSWORDTOKEN_API, {
        email,
      });
      toast.success(res?.data?.message);
      setEmailSent(true);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
      toast.dismiss(toastId);
    }
  };
}

export function verifyResetToken(resetPasswordToken, password) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const res = await publicConnector("POST", VERIFYRESETTOKEN_API, {
        resetPasswordToken,
        password,
      });
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
      toast.dismiss(toastId);
    }
  };
}

export const logout = async () => {
  const toastId = toast.loading("Loading...");
  try {
    await privateConnector("POST", LOGOUT_API);
    localStorage.removeItem("user");
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  } finally {
    toast.dismiss(toastId);
  }
};

export const blockUser = async (userId) => {
  try {
    await privateConnector("POST", BLOCKUSER_API, { userId });
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export const unBlockUser = async (userId) => {
  try {
    await privateConnector("POST", UNBLOCKUSER_API, { userId });
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export const changePassword = (currentPassword, newPassword) => {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...");
    dispatch(setLoading(true));
    try {
      const res = await privateConnector("PATCH", CHANGEPASSWORD_API, {
        oldPassword: currentPassword,
        newPassword,
      });
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      dispatch(setLoading(false));
      toast.dismiss(toastId);
    }
  };
};
