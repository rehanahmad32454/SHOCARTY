import toast from "react-hot-toast";
import { setLoading, setUser } from "../../slices/authSlice";
import { UserEndPoints } from "../apis";
import { privateConnector, publicConnector } from "../apiConnectors";
import {
  setTotalPages,
  setUserLoading,
  setUsers,
} from "../../slices/userSlice";

const {
  GETUSERDETAILS_API,
  GETALLUSERS_API,
  UPDATEPROFILE_API,
  GETDASHBOARDSTATS_API,
  CONTACTUS_API,
} = UserEndPoints;

export function getUser() {
  return async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const res = await privateConnector("GET", GETUSERDETAILS_API);
      dispatch(setUser(res?.data?.data?.user));
      localStorage.setItem("user", JSON.stringify(res?.data?.data?.user));
    } catch (error) {
      dispatch(setUser(null));
      localStorage.removeItem("user");
      const status = error?.response?.status;
      if (status !== 401) {
        console.error("Unexpected getUser error:", error);
      }
    } finally {
      dispatch(setLoading(false));
    }
  };
}

export function getAllUsers(search, page, limit) {
  return async (dispatch) => {
    try {
      dispatch(setUserLoading(true));
      const res = await privateConnector(
        "POST",
        GETALLUSERS_API,
        null,
        {},
        {
          search,
          page,
          limit,
        },
      );
      dispatch(setUsers(res.data.data.users));
      dispatch(setTotalPages(res.data.data.totalPages));
    } catch (error) {
    } finally {
      dispatch(setUserLoading(false));
    }
  };
}

export function updateUser(formData) {
  const toastId = toast.loading("Loading...");
  return async (dispatch) => {
    try {
      dispatch(setUserLoading(true));
      const res = await privateConnector("PATCH", UPDATEPROFILE_API, formData);
      dispatch(setUser(res?.data?.data?.user));
      localStorage.setItem("user", JSON.stringify(res?.data?.data?.user));
      toast.success(res?.data?.message);
    } catch (error) {
      toast.error(error?.response?.data?.message);
    } finally {
      toast.dismiss(toastId);
      dispatch(setUserLoading(false));
    }
  };
}

export const getDashboardStats = async () => {
  try {
    const res = await privateConnector("GET", GETDASHBOARDSTATS_API);
    return res;
  } catch (error) {
    toast.error(error?.response?.data?.message);
    throw error;
  }
};

export const contactUs = async (
  firstName,
  lastName,
  email,
  contactNumber,
  message,
) => {
  try {
    const res = await publicConnector("POST", CONTACTUS_API, {
      firstName,
      lastName,
      email,
      contactNumber,
      message,
    });
    toast.success(res?.data?.message);
    return res;
  } catch (error) {
    throw error;
  }
};
