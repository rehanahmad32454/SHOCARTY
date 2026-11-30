import React, { useRef, useState } from "react";
import useOnClickOutside from "../../../hooks/useOnClickOutside";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../services/operations/authApi";
import { setUser } from "../../../slices/authSlice";
import { setCsrfToken } from "../../../services/security";

const ProfileDropdown = () => {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useOnClickOutside(ref, () => setOpen(false));

  async function logoutUser() {
    try {
      await logout();
      dispatch(setUser(null));
      setCsrfToken(null);
      localStorage.removeItem("user");
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div
      className="hover:cursor-pointer relative"
      onClick={() => setOpen(!open)}
    >
      <div className="w-10 h-10 rounded-full">
        <img
          className="w-full h-full rounded-full ring-2 ring-violet-500 object-contain"
          src={user?.image}
          alt={user?.firstName}
          loading="lazy"
        />
      </div>
      {open && (
        <div
          ref={ref}
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col gap-y-1 border border-gray-200 absolute z-1 right-0 bg-white p-2 rounded-md"
        >
          <Link
            onClick={() => setOpen(!open)}
            to="/dashboard/myprofile"
            className="cursor-pointer hover:text-violet-600 rounded-md p-1 hover:bg-violet-100"
          >
            Dashboard
          </Link>
          <div
            onClick={() => {
              setOpen(!open);
              logoutUser();
            }}
            className="cursor-pointer hover:text-red-600 p-1 rounded-md hover:bg-red-200"
          >
            Logout
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
