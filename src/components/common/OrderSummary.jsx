import React from "react";

export const OrderSummary = ({ totalPrice }) => {
  return (
    <div className="flex flex-col gap-y-2">
      <h1 className="text-xl font-semibold">ORDER SUMMARY</h1>
      <div className="border border-gray-200"></div>
      <div className="flex justify-between">
        <div className="text-gray-500">SubTotal</div>
        <div>{totalPrice}</div>
      </div>
      <div className="flex justify-between">
        <div className="text-gray-500">Delivery</div>
        <div className="text-green-600 font-medium">FREE</div>
      </div>
      <div className="border border-gray-200"></div>
      <div className="flex justify-between text-gray-900">
        <div>ORDER TOTAL</div>
        <div>&#8377;{totalPrice}</div>
      </div>
    </div>
  );
};
