import React from "react";
import { useForm } from "react-hook-form";
import { paymentMethod } from "../../../../data/paymentmethod";
import { useDispatch, useSelector } from "react-redux";
import { setOrder, setStep } from "../../../../slices/orderSlice";
import { FaCreditCard, FaMoneyBill } from "react-icons/fa";

export const PaymentSection = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { order } = useSelector((state) => state.order);
  const dispatch = useDispatch();
  function onsubmit(data) {
    const { paymentMethod } = data;
    dispatch(setOrder({ ...order, paymentMethod }));
    dispatch(setStep(3));
  }

  return (
    <div className="w-full">
      <form className="flex flex-col gap-y-4" onSubmit={handleSubmit(onsubmit)}>
        <div>
          <label className="text-xl font-semibold">payment Method</label>
        </div>
        <div className="flex flex-col gap-2 justify-center">
          {paymentMethod.map((pmethod, index) => (
            <div className="flex gap-x-4 items-center" key={index}>
              <div className="w-full">
                <label className="cursor-pointer transition hover:border-blue-400 hover:bg-blue-50 flex items-center gap-x-4 border p-2 rounded-lg">
                  <input
                    type="radio"
                    value={pmethod}
                    {...register("paymentMethod", {
                      required: "Payment method is required",
                    })}
                  ></input>
                  {index === 0 ? (
                    <FaCreditCard className="text-2xl text-blue-600" />
                  ) : (
                    <FaMoneyBill className="text-2xl text-emerald-600" />
                  )}
                  {index === 0 ? pmethod : "Cash on Delivery"}
                </label>
              </div>
            </div>
          ))}
          {errors.paymentMethod && (
            <span className="text-sm text-red-500">
              {errors.paymentMethod.message}
            </span>
          )}
        </div>
        <div className="flex gap-x-8">
          <button
            className="flex-1 text-base font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer px-1 py-2"
            type="button"
            onClick={() => dispatch(setStep(1))}
          >
            back
          </button>
          <button
            className="flex-1 text-base font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer px-1 py-2"
            type="submit"
          >
            next
          </button>
        </div>
      </form>
    </div>
  );
};
