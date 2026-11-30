import { ACCOUNT_TYPE } from "../utils/constants";

export const sidebarLinks = [
  {
    id: 1,
    name: "Dashboard",
    type: ACCOUNT_TYPE.ADMIN,
    path: "/dashboard/overview",
    icon: "VscDashboard",
  },
  {
    id: 2,
    name: "My Profile",
    path: "/dashboard/myprofile",
    icon: "CgProfile",
  },
  {
    id: 3,
    name: "Products",
    type: ACCOUNT_TYPE.ADMIN,
    path: "/dashboard/products",
    icon: "MdOutlineInventory2",
  },
  {
    id: 4,
    name: "Categories",
    type: ACCOUNT_TYPE.ADMIN,
    path: "/dashboard/categories",
    icon: "MdOutlineCategory",
  },
  {
    id: 5,
    name: "Add Product",
    path: "/dashboard/addproduct",
    type: ACCOUNT_TYPE.ADMIN,
    icon: "AiOutlinePlusCircle",
  },
  {
    id: 6,
    name: "Add Category",
    path: "/dashboard/addcategory",
    type: ACCOUNT_TYPE.ADMIN,
    icon: "AiOutlinePlusCircle",
  },
  {
    id: 7,
    name: "Users",
    path: "/dashboard/users",
    type: ACCOUNT_TYPE.ADMIN,
    icon: "LuUsers",
  },
  {
    id: 8,
    name: "Setting",
    path: "/dashboard/setting",
    icon: "IoSettingsOutline",
  },
];
