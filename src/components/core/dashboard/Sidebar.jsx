import React, { useState } from "react";
import { sidebarLinks } from "../../../data/dashboard-links";
import SidebarLink from "./SidebarLink";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../services/operations/authApi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { VscSignOut } from "react-icons/vsc";
import { ConfirmationModal } from "../../common/ConfirmationModal";
import { setUser } from "../../../slices/authSlice";
import { setCsrfToken } from "../../../services/security";

export const Sidebar = () => {
  const [confirmationModal, setConfirmationModal] = useState(null);
  const [Loading, setLoading] = useState(false);

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  async function logoutUser() {
    try {
      setLoading(true);
      await logout();
      dispatch(setUser(null));
      setCsrfToken(null);
      localStorage.removeItem("user");
      navigate("/")
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setConfirmationModal(null);
    }
  }

  return (
    <div className="hidden md:flex bg-white min-h-[calc(100vh-3.5rem)] min-w-52 flex-col items-center">
      <div className="w-full flex flex-col gap-y-1">
        {sidebarLinks.map((link) => {
          if (link.type && user?.role !== link.type) {
            return null;
          }
          return <SidebarLink key={link.id} link={link} iconName={link.icon} />;
        })}
        <button
          className="w-full px-8 py-2 text-left"
          onClick={() => {
            setConfirmationModal({
              text1: "Are you sure?",
              text2: "You will be logged out from your account.",
              btn1Text: "Logout",
              loadingText: "Logging out...",
              btn2Text: "Cancel",
              btn1Handler: logoutUser,
              btn2Handler: () => setConfirmationModal(null),
            });
          }}
        >
          <div className="flex items-center gap-x-2 cursor-pointer p-1">
            <VscSignOut className="text-lg" />
            <span>Logout</span>
          </div>
        </button>
      </div>
      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} Loading={Loading} />
      )}
    </div>
  );
};
