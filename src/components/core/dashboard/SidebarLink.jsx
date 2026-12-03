import React from "react";
import { NavLink } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { AiOutlinePlusCircle } from "react-icons/ai";
import { MdOutlineCategory, MdOutlineInventory2 } from "react-icons/md";
import useRouteMatch from "../../../hooks/useRouteMatch";
import { IoSettingsOutline } from "react-icons/io5";
import { FaHome } from "react-icons/fa";
import { FaInfoCircle } from "react-icons/fa";
import { MdMail } from "react-icons/md";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { LuShoppingBag, LuUsers } from "react-icons/lu";
import { VscDashboard } from "react-icons/vsc";

const SidebarLink = ({ link, iconName, hide, setHide }) => {
  const Icons = {
    VscDashboard,
    FaHome,
    FaInfoCircle,
    MdMail,
    CgProfile,
    AiOutlinePlusCircle,
    MdOutlineInventory2,
    LuUsers,
    IoSettingsOutline,
    MdOutlineCategory,
    AiOutlineShoppingCart,
    LuShoppingBag,
  };

  const Icon = Icons[iconName];

  return (
    <NavLink
      className={`px-8 py-1 ${useRouteMatch(link.path) ? "bg-violet-200/40 text-violet-700" : "text-black"}`}
      to={link.path}
      onClick={() => setHide?.(!hide)}
    >
      <div className="flex items-center gap-x-2 p-1">
        <Icon className="text-lg" />
        <span>{link.name}</span>
      </div>
    </NavLink>
  );
};

export default SidebarLink;
