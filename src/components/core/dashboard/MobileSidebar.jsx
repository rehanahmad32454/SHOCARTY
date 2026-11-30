import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navbarLinks } from "../../../data/navbar-links";
import { sidebarLinks } from "../../../data/dashboard-links";
import SidebarLink from "./SidebarLink";
import { ACCOUNT_TYPE } from "../../../utils/constants";
import useAuth from "../../../hooks/useAuth";
import useOnClickOutside from "../../../hooks/useOnClickOutside";
import { RxCross1 } from "react-icons/rx";
import { LuLogOut } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { logout } from "../../../services/operations/authApi";
import { setUser } from "../../../slices/authSlice";
import { setCsrfToken } from "../../../services/security";

export const MobileSidebar = ({ hide, setHide }) => {
  const mobileRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  useOnClickOutside(mobileRef, () => setHide(true));
  const { user, checked } = useAuth();

  return (
    <div
      ref={mobileRef}
      className={`${hide && "-translate-x-full"} transition ease-in duration-300 fixed flex flex-col gap-y-2 inset-x-0 w-52 top-0 bottom-0 z-50 overflow-y-auto bg-white md:hidden`}
    >
      <div className="px-2 py-4">
        <RxCross1
          className="cursor-pointer font-bold"
          onClick={() => setHide(true)}
          size={24}
          color="#64783"
          strokeWidth={1.8}
        />
      </div>
      <div className="h-px border border-gray-200"></div>
      <nav className="flex flex-col gap-1">
        {navbarLinks.map((link) => {
          if (link.type && user?.role !== link.type) {
            return null;
          }
          return (
            <SidebarLink
              hide={hide}
              setHide={setHide}
              key={link.id}
              link={link}
              iconName={link.icon}
            />
          );
        })}
        <div className="h-px border border-gray-200"></div>
        {checked ? (
          user?.role === ACCOUNT_TYPE.CUSTOMER && (
            <SidebarLink
              link={{
                id: "mobile-order",
                name: "Cart",
                path: "/cart",
                icon: "AiOutlineShoppingCart",
              }}
              hide={hide}
              setHide={setHide}
              iconName="AiOutlineShoppingCart"
            />
          )
        ) : (
          <div className="h-9 w-full bg-gray-200 animate-pulse" />
        )}
        {checked ? (
          (user?.role === ACCOUNT_TYPE.ADMIN ||
            user?.role === ACCOUNT_TYPE.CUSTOMER) && (
            <SidebarLink
              link={{
                id: "mobile-cart",
                name: "Orders",
                path: "/orders",
                icon: "LuShoppingBag",
              }}
              hide={hide}
              setHide={setHide}
              iconName="LuShoppingBag"
            />
          )
        ) : (
          <div className="h-9 w-full bg-gray-200 animate-pulse" />
        )}
        {checked ? (
          user ? (
            <div className="w-full flex flex-col gap-y-1">
              {sidebarLinks.map((link) => {
                if (link.type && user?.role !== link.type) {
                  return null;
                }
                return (
                  <SidebarLink
                    hide={hide}
                    setHide={setHide}
                    key={link.id}
                    link={link}
                    iconName={link.icon}
                  />
                );
              })}
              <button>
                <div
                  className="cursor-pointer flex gap-1 px-9 items-center"
                  onClick={async () => {
                    try {
                      setHide(!hide);
                      await logout();
                      dispatch(setUser(null));
                      setCsrfToken(null);
                      localStorage.removeItem("user");
                      navigate("/");
                    } catch {}
                  }}
                >
                  <LuLogOut size={20} />
                  <span>Logout</span>
                </div>
              </button>
            </div>
          ) : (
            <div className="p-2 w-full flex flex-col gap-y-1 mx-auto">
              <Link to="/login" onClick={() => setHide(!hide)}>
                <button className="w-full font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 px-2 py-1 cursor-pointer">
                  Login
                </button>
              </Link>
              <Link to="/signup" onClick={() => setHide(!hide)}>
                <button className="w-full font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 px-2 py-1 cursor-pointer">
                  Signup
                </button>
              </Link>
            </div>
          )
        ) : (
          <div className="flex flex-col gap-y-1">
            <div className="h-9 w-full bg-gray-200 animate-pulse" />
            <div className="h-9 w-full bg-gray-200 animate-pulse" />
          </div>
        )}
      </nav>
    </div>
  );
};
