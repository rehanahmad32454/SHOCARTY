import express from "express";
import {
  addProduct,
  deleteProduct,
  getAllProducts,
  getHomeData,
  getProduct,
  searchFilter,
  updateProduct,
} from "../controllers/Product.js";
import { auth, isAdmin } from "../middlewares/auth.js";
import { doubleCsrfProtection } from "../middlewares/csrf.js";
import { normalLimiter, searchLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.post("/getproduct", normalLimiter, getProduct);
router.post(
  "/addproduct",
  normalLimiter,
  auth,
  isAdmin,
  doubleCsrfProtection,
  addProduct,
);
router.patch(
  "/updateproduct",
  normalLimiter,
  auth,
  isAdmin,
  doubleCsrfProtection,
  updateProduct,
);
router.delete(
  "/deleteproduct",
  normalLimiter,
  auth,
  isAdmin,
  doubleCsrfProtection,
  deleteProduct,
);
router.post(
  "/getallproducts",
  normalLimiter,
  auth,
  isAdmin,
  getAllProducts,
);
router.post("/searchfilter", searchLimiter, searchFilter);
router.get("/gethomedata", normalLimiter, getHomeData);
export default router;