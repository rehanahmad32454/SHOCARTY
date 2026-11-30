import express from "express";
import { auth, isAdmin } from "../middlewares/auth.js";
import {
  addCategory,
  deleteCategory,
  editCategory,
  getCategories,
  getCategory,
} from "../controllers/Category.js";
import { doubleCsrfProtection } from "../middlewares/csrf.js";
import { normalLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.post(
  "/addcategory",
  normalLimiter,
  auth,
  doubleCsrfProtection,
  isAdmin,
  addCategory,
);

router.get("/getcategories", normalLimiter, getCategories);
router.post("/getcategory", normalLimiter, auth, isAdmin, getCategory);
router.patch(
  "/editcategory",
  normalLimiter,
  auth,
  doubleCsrfProtection,
  isAdmin,
  editCategory,
);
router.delete(
  "/deletecategory",
  normalLimiter,
  auth,
  doubleCsrfProtection,
  isAdmin,
  deleteCategory,
);
export default router;
