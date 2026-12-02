import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import CartItem from "../models/CartItem.js";
import Order from "../models/Order.js";
import OrderItem from "../models/OrderItem.js";
import { getRazorpayInstance } from "../configs/Razorpay.js";
import {
  isEmpty,
  isValidPaymentMethod,
  isValidMongoId,
  isValidContactNumber,
} from "../utils/validation/validate.js";
import Crypto from "crypto";
import { ENV } from "../configs/Env.js";
import { APP_CONFIG } from "../constants/appConfig.js";
import { successResponse, errorResponse } from "../utils/helpers/response.js";
import { cloudinaryImageUploader } from "../utils/helpers/imageUploader.js";
import { cloudinaryImageRemover } from "../utils/helpers/imageRemover.js";

const {
  ESCAPED_SEARCH_REGEX,
  ROLE: { ADMIN },
  ORDERSTATUS: { PENDING, PLACED, PAID, FAILED, CANCELLED, DELIVERED },
  PAYEMENTSTAUS: { COD, ONLINE },
} = APP_CONFIG;
const { SHOCARTY_ORDER, RAZORPAY_SECRET } = ENV;
const { DEFAULT_PAGE, DEFAULT_LIMIT } = APP_CONFIG;

export const placeOrder = async (req, res) => {
  console.log("Payments : placeOrder() : Exceution Start");
  const {
    fullName,
    contactNumber,
    address,
    city,
    state,
    zipCode,
    country,
    paymentMethod,
  } = req.body;
  let razorpay = getRazorpayInstance();
  let session;
  let uploadedPublicIds = [];
  try {
    const userId = req.user._id;
    if (
      isEmpty(fullName) ||
      isEmpty(contactNumber) ||
      isEmpty(address) ||
      isEmpty(city) ||
      isEmpty(state) ||
      isEmpty(country) ||
      isEmpty(zipCode) ||
      isEmpty(paymentMethod)
    ) {
      return errorResponse(res, {
        message: "All fields are required",
        statusCode: 400,
      });
    }
    if (!isValidContactNumber(contactNumber)) {
      return errorResponse(res, {
        message: "Invalid contact number",
        statusCode: 400,
      });
    }
    if (!isValidPaymentMethod(paymentMethod)) {
      return errorResponse(res, {
        message: "Invalid payment method",
        statusCode: 400,
      });
    }
    const cart = await Cart.findOne({ userId: userId });
    if (!cart) {
      return errorResponse(res, {
        message: "Cart is empty",
        statusCode: 404,
      });
    }
    const cartItems = await CartItem.find({ cartId: cart._id }).lean();
    if (cartItems.length === 0) {
      return errorResponse(res, {
        message: "No items in cart",
        statusCode: 404,
      });
    }
    let newCartItems = await Promise.all(
      cartItems.map(async (item) => {
        let uploadOrderImages = await cloudinaryImageUploader(
          item.thumbnail,
          SHOCARTY_ORDER,
        );
        uploadedPublicIds.push(uploadOrderImages.public_id);
        return {
          ...item,
          thumbnail: uploadOrderImages.secure_url,
        };
      }),
    );
    let totalPrice = 0;
    session = await mongoose.startSession();
    session.startTransaction();
    let [order] = await Order.create(
      [
        {
          userId,
          fullName,
          contactNumber,
          address,
          city,
          state,
          zipCode,
          country,
          totalPrice: 0,
          orderStatus: paymentMethod === COD ? PLACED : PENDING,
          paymentMethod,
        },
      ],
      { session },
    );
    let orderItems = newCartItems.map((item) => {
      const price = parseFloat(item.priceAtAdd);
      const quantity = parseFloat(item.quantity);
      totalPrice += price * quantity;
      return {
        orderId: order._id,
        thumbnail: item.thumbnail,
        productId: item.productId,
        productName: item.productName,
        priceAtPurchase: item.priceAtAdd,
        quantity: item.quantity,
      };
    });
    await OrderItem.insertMany(orderItems, { session });
    order.totalPrice = totalPrice;
    await order.save({ session });
    console.log("Payments : placeOrder() : Exceution End");
    if (paymentMethod === COD) {
      await CartItem.deleteMany({ cartId: cart._id }, { session });
      cart.totalPrice = 0;
      await cart.save({ session });
    }
    await session.commitTransaction();
    if (paymentMethod === ONLINE) {
      const options = {
        amount: totalPrice * 100,
        currency: "INR",
        receipt: `ord_${Math.random().toString(36).slice(2, 10)}`,
      };
      const razorPayOrder = await razorpay.orders.create(options);
      return successResponse(res, {
        data: { razorPayOrder, orderId: order._id },
        statusCode: 201,
        message: "Order created successfully",
      });
    }
    return successResponse(res, {
      message: "Order placed cod",
      statusCode: 201,
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to place order`);
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }
    await Promise.all(
      uploadedPublicIds.map((pid) => cloudinaryImageRemover(pid)),
    );
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};

export const verifyPayment = async (req, res) => {
  let session;
  try {
    console.log("Payments : verifyPayment() : Exceution Start");
    const userId = req.user._id;
    const razorpay_order_id = req.body?.razorpay_order_id;
    const razorpay_payment_id = req.body?.razorpay_payment_id;
    const razorpay_signature = req.body?.razorpay_signature;
    const orderId = req.body?.orderId;
    if (!isValidMongoId(orderId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    if (
      isEmpty(razorpay_order_id) ||
      isEmpty(razorpay_payment_id) ||
      isEmpty(razorpay_signature)
    ) {
      return errorResponse(res, {
        message: "Missing payment details",
        statusCode: 400,
      });
    }
    const order = await Order.findOne({ _id: orderId, userId: userId });
    if (!order) {
      return errorResponse(res, {
        message: "Order not found",
        statusCode: 404,
      });
    }
    if (order.orderStatus === PAID) {
      return errorResponse(res, {
        message: "Order already paid",
        statusCode: 409,
      });
    }
    const generatedSignature = Crypto.createHmac("sha256", RAZORPAY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    if (generatedSignature !== razorpay_signature) {
      order.orderStatus = FAILED;
      await order.save();
      return errorResponse(res, {
        message: "Payment verification failed",
        statusCode: 400,
      });
    }
    session = await mongoose.startSession();
    session.startTransaction();
    order.orderStatus = PAID;
    await order.save({ session });
    const cart = await Cart.findOne({ userId: userId }).session(session);
    if (cart) {
      await CartItem.deleteMany({ cartId: cart._id }, { session });
      cart.totalPrice = 0;
      await cart.save({ session });
    }
    await session.commitTransaction();
    console.log("Payments : verifyPayment() : Exceution End");
    return successResponse(res, {
      message: "Payment completed successfully",
    });
  } catch (error) {
    if (session?.inTransaction()) {
      await session.abortTransaction();
    }
    console.log(`Error: ${error.message} failed to verify payment`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  } finally {
    if (session) {
      await session.endSession();
    }
  }
};

export const markPaymentFailed = async (req, res) => {
  let userId = req.user._id;
  try {
    console.log("Payments : markPaymentFailed() : Exceution Start");
    const { orderId } = req.body;
    if (!isValidMongoId(orderId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    const order = await Order.findOne({ _id: orderId, userId: userId });
    if (!order) {
      return errorResponse(res, {
        message: "Order not found",
        statusCode: 404,
      });
    }
    if (order.orderStatus === PAID) {
      return errorResponse(res, {
        message: "Order already paid",
        statusCode: 409,
      });
    }
    order.orderStatus = FAILED;
    await order.save();
    console.log("Payments : markPaymentFailed() : Exceution End");
    return successResponse(res, {
      message: "Order marked as failed",
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to mark payment failed`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const updateOrderStatus = async (req, res) => {
  let role = req.user.role;
  try {
    console.log("Payments : updateOrderStatus() : Exceution Start");
    const { orderId, orderStatus } = req.body;
    if (!isValidMongoId(orderId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    let query = {};
    if (role === ADMIN) {
      query._id = orderId;
    } else {
      query._id = null;
    }
    if (![DELIVERED, CANCELLED].includes(orderStatus)) {
      return errorResponse(res, {
        message: "Invalid order status",
        statusCode: 422,
      });
    }
    const order = await Order.findOne(query);
    if (!order) {
      return errorResponse(res, {
        message: "Order not found",
        statusCode: 404,
      });
    }
    if (
      order?.orderStatus.includes(
        [DELIVERED, CANCELLED, PENDING, FAILED].includes(orderStatus),
      )
    ) {
      return errorResponse(res, {
        message: "Invalid order status",
        statusCode: 422,
      });
    }
    order.orderStatus = orderStatus;
    await order.save();
    console.log("Payments : updateOrderStatus() : Exceution End");
    return successResponse(res, {
      message: `${orderStatus === DELIVERED ? "Order delivered successfully" : "Order cancelled successfully"}`,
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to update order status`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const cancelOrder = async (req, res) => {
  let userId = req.user._id;
  const role = req.user.role;
  try {
    console.log("Payments : cancelOrder() : Exceution Start");
    const { orderId } = req.body;
    if (!isValidMongoId(orderId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    let query = {
      _id: orderId,
    };
    if (role !== ADMIN) {
      query.userId = userId;
    }
    const order = await Order.findOne(query);
    if (!order) {
      return errorResponse(res, {
        message: "Order not found",
        statusCode: 409,
      });
    }
    if (order?.orderStatus === FAILED) {
      return errorResponse(res, {
        message: "Cannot cancel failed order",
        statusCode: 409,
      });
    }
    if (order?.orderStatus === DELIVERED) {
      return errorResponse(res, {
        message: "Cannot cancel delivered order",
        statusCode: 409,
      });
    }
    if (order?.orderStatus === CANCELLED) {
      return errorResponse(res, {
        message: "Order already cancelled",
        statusCode: 409,
      });
    }
    order.orderStatus = CANCELLED;
    await order.save();
    console.log("Payments : cancelOrder() : Exceution End");
    return successResponse(res, { message: "Order cancelled successfully" });
  } catch (error) {
    console.log(`Error: ${error.message} failed to cancel order`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const getOrders = async (req, res) => {
  try {
    console.log("Payments : getOrders() : Exceution Start");
    const userId = req.user._id;
    const role = req.user.role;
    const { search, page = DEFAULT_PAGE, limit = DEFAULT_LIMIT } = req.query;
    let query = {};
    if (role !== ADMIN) {
      query.userId = userId;
    }
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      sort: { createdAt: -1 },
    };
    const escapedSearch = search?.replace(ESCAPED_SEARCH_REGEX, "\\$&");
    if (!isEmpty(search)) {
      query.$or = [];
      if (isValidMongoId(escapedSearch)) {
        query.$or.push({
          _id: new mongoose.Types.ObjectId(escapedSearch),
        });
      } else {
        return successResponse(res, {
          data: {
            orders: [],
            total: 0,
            page: Number(page) || 1,
            totalPages: 0,
          },
          message: "Orders fetched successfully",
        });
      }
    }
    const orders = await Order.paginate(query, {
      ...options,
      lean: true,
      leanWithId: false,
    });
    const data = {
      orders: orders.docs,
      total: orders.totalDocs,
      page: orders.page,
      totalPages: orders.totalPages,
    };
    const orderIds = data.orders.map((order) => order._id);
    const items = await OrderItem.find({ orderId: { $in: orderIds } });
    const allDatas = data.orders.map((order) => ({
      ...order,
      items: items.filter(
        (itm) => itm.orderId.toString() === order._id.toString(),
      ).length,
    }));
    data.orders = allDatas;
    console.log("Payments : getOrders() : Exceution End");
    return successResponse(res, {
      data: {
        orders: allDatas,
        total: orders.totalDocs,
        page: orders.page,
        totalPages: orders.totalPages,
      },
      message: "Orders fetched successfully",
    });
  } catch (error) {
    console.log(`Error: ${error.message} failed to get orders`);
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};

export const getOrder = async (req, res) => {
  try {
    console.log("Payments : getOrder() : Exceution Start");
    const { orderId } = req.body;
    console.log("Get Order Body:", req.body);
    console.log("Order ID:", req.body.orderId);
    const order = await Order.findOne({ _id: orderId }).lean();
    if (!isValidMongoId(orderId)) {
      return errorResponse(res, {
        message: "Invalid mongoid",
        statusCode: 422,
      });
    }
    if (!order) {
      return errorResponse(res, {
        message: "Order not found",
        statusCode: 400,
      });
    }
    const items = await OrderItem.find({ orderId: order._id });
    order.orderItems = items;
    console.log("Payments : getOrder() : Exceution End");
    return successResponse(res, {
      data: order,
      message: "Order fetched successfully",
    });
  } catch (error) {
    return errorResponse(res, {
      error: error.message,
      message: "Internal server error",
    });
  }
};
