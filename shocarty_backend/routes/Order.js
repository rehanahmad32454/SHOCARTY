import express from "express";
import { auth, isAdmin, isCustomer } from "../middlewares/auth.js";
import {
  cancelOrder,
  getOrder,
  getOrders,
  markPaymentFailed,
  placeOrder,
  updateOrderStatus,
  verifyPayment,
} from "../controllers/Order.js";
import { doubleCsrfProtection } from "../middlewares/csrf.js";
import { normalLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.post(
  "/placeorder",
  normalLimiter,
  auth,
  isCustomer,
  doubleCsrfProtection,
  placeOrder,
);
router.post(
  "/verifypayment",
  normalLimiter,
  auth,
  isCustomer,
  doubleCsrfProtection,
  verifyPayment,
);
router.post(
  "/updateorderstatus",
  normalLimiter,
  auth,
  isAdmin,
  doubleCsrfProtection,
  updateOrderStatus,
);
router.post("/getorders", normalLimiter, auth, getOrders);
router.post(
  "/cancelorder",
  normalLimiter,
  auth,
  doubleCsrfProtection,
  cancelOrder,
);
router.post(
  "/markpaymentfailed",
  normalLimiter,
  auth,
  isCustomer,
  doubleCsrfProtection,
  markPaymentFailed,
);
router.post("/getorder", normalLimiter, auth, doubleCsrfProtection, getOrder);
export default router;
