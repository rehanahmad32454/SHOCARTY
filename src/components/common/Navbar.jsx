import React, { useEffect, useState } from "react";
import logo from "../../assets/Logo/logo-full.png";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link, useLocation } from "react-router-dom";
import { navbarLinks } from "../../data/navbar-links";
import { MobileSidebar } from "../core/dashboard/MobileSidebar";
import useAuth from "../../hooks/useAuth";
import Profiledropdown from "../core/Auth/ProfileDropdown";
import { LuShoppingBag } from "react-icons/lu";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { ACCOUNT_TYPE } from "../../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { getCartDetails } from "../../services/operations/cartApi";

export const Navbar = () => {
  const dispatch = useDispatch();
  const { user, checked } = useAuth();
  const { cart } = useSelector((state) => state.cart);
  const [hide, setHide] = useState(true);
  const location = useLocation();
  useEffect(() => {
    if (user?.role === ACCOUNT_TYPE.CUSTOMER) {
      dispatch(getCartDetails());
    }
  }, [dispatch]);

  return (
    <div className="sticky z-40 top-0 w-full bg-white">
      <div className="w-full mx-auto p-2 max-w-7xl flex md:flex-row flex-row-reverse justify-between text-lg font-semibold items-center">
        <Link to="/" className="h-10 w-36" onClick={() => setHide(true)}>
          <img
            src={logo}
            alt="logo"
            loading="lazy"
            className="md:w-full w-30 h-full object-contain"
          />
        </Link>
        <button
          type="button"
          className="md:hidden cursor-pointer"
          aria-label="Toggle mobile menu"
          aria-expanded={!hide}
          onClick={() => setHide((prev) => !prev)}
        >
          <GiHamburgerMenu className="text-4xl" />
        </button>
        <div className="hidden md:flex gap-x-4">
          {navbarLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={
                location.pathname === link.path ? "text-blue-600" : "text-black"
              }
            >
              {link.name}
            </Link>
          ))}
        </div>
        {checked ? (
          user ? (
            <div className="hidden md:flex gap-4 items-center">
              <div className="flex gap-2 items-center justify-center">
                {user.role === ACCOUNT_TYPE.CUSTOMER && (
                  <Link to="/cart">
                    <div className="relative">
                      <div className="absolute text-sm text-violet-600 -top-3 left-2 rounded-full animate-bounce p-1">
                        {cart?.totalItems > 0 && cart?.totalItems}
                      </div>
                      <AiOutlineShoppingCart size={26} />
                    </div>
                  </Link>
                )}
                <Link to="/orders">
                  <LuShoppingBag size={26} />
                </Link>
              </div>
              <Profiledropdown />
            </div>
          ) : (
            <div className="hidden md:flex gap-2">
              <Link to="/login">
                <button className="px-2 py-1 font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 cursor-pointer">
                  Login
                </button>
              </Link>

              <Link to="/signup">
                <button className="px-2 py-1 font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 cursor-pointer">
                  Signup
                </button>
              </Link>
            </div>
          )
        ) : (
          <div className="hidden md:block h-9 w-9 bg-gray-200 animate-pulse rounded-full" />
        )}
      </div>
      <MobileSidebar hide={hide} setHide={setHide} />
    </div>
  );
};
