import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { OrderSummary } from "../../../common/OrderSummary";
import { setStep } from "../../../../slices/orderSlice";
import { useNavigate } from "react-router-dom";
import { placeOrder } from "../../../../services/operations/orderApi";

export const ReviewOrder = () => {
  const { order } = useSelector((state) => state.order);
  const { cart } = useSelector((state) => state.cart);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  function PlaceOrder() {
    dispatch(placeOrder(order, navigate));
  }
  return (
    <div className="mx-auto flex flex-col bg-white rounded-lg p-2">
      <div className="flex flex-col gap-2">
        <div className="text-xl font-semibold">Review your order</div>
        <div className="text-gray-500">
          Please verify your details before placing your order
        </div>
        <div className="flex flex-col gap-2 border border-gray-400 rounded-lg p-2">
          <div className="font-semibold">Delivery Address</div>
          <div>
            <div className="break-all font-semibold">{order?.fullName}</div>
            <div className="break-all text-gray-500">
              {order?.city}, {order?.state} ,{order?.zipCode}, {order?.country}
            </div>
            <div>Contact: {order?.contactNumber}</div>
          </div>
        </div>
        <div className="flex flex-col gap-2 border border-gray-400 rounded-lg p-2">
          <div className="font-semibold">Payment Method</div>
          <div className="text-gray-500">
            {order?.paymentMethod === "Online"
              ? "Online Payment"
              : "Cash on Delivery"}
          </div>
        </div>
        <div className="border border-gray-400 rounded-lg p-2">
          <OrderSummary totalPrice={cart?.totalPrice} />
        </div>
      </div>

      <div className="flex gap-x-4">
        <button
          className="flex-1 mt-5 text-base font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer px-1 py-2"
          onClick={() => dispatch(setStep(2))}
        >
          back
        </button>
        <button
          className="flex-1 mt-5 text-base font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer px-1 py-2"
          onClick={() => PlaceOrder()}
        >
          Place Order
        </button>
      </div>
    </div>
  );
};
