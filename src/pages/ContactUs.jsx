import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { contactUs } from "../services/operations/userApi";

export const ContactUs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [Loading, setLoading] = useState(false);

  async function onSubmit(data) {
    try {
      setLoading(true);
      await contactUs(
        data?.firstName,
        data?.lastName,
        data?.email,
        data?.contactNumber,
        data?.message,
      );
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full flex justify-center items-center p-4">
      <div className="bg-white border border-gray-200 rounded-xl flex flex-col gap-4 p-4">
        <div className="text-2xl font-semibold text-center">
          We're here to help!
        </div>
        <div className="text-sm text-gray-500">
          Have a question about a product, order, or payment? Contact us
          anytime.
        </div>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full flex flex-col gap-3"
        >
          <div className="flex gap-3 flex-wrap">
            <div className="flex flex-col gap-1 flex-1">
              <label>First Name</label>
              <input
                {...register("firstName", {
                  required: "First name is required",
                })}
                type="text"
                placeholder="Enter first name"
                className="p-2 rounded-md border border-gray-200"
              ></input>
              {errors.firstName && (
                <span className="text-sm text-red-500">
                  {errors.firstName.message}
                </span>
              )}
            </div>
            <div className="flex flex-col gap-1 flex-1">
              <label>Last Name</label>
              <input
                {...register("lastName", { required: "last name is required" })}
                type="text"
                placeholder="Enter last name"
                className="p-2 rounded-md border border-gray-200"
              ></input>
              {errors.lastName && (
                <span className="text-sm text-red-500">
                  {errors.lastName.message}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label>Email Address</label>
            <input
              {...register("email", { required: "email is required" })}
              type="email"
              placeholder="Enter email address"
              className="p-2 rounded-md border border-gray-200"
            ></input>
            {errors.email && (
              <span className="text-sm text-red-500">
                {errors.email.message}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label>Contact Number</label>
            <input
              {...register("contactNumber", {
                required: "contact number is required",
              })}
              type="number"
              placeholder="Enter contact number"
              className="p-2 rounded-md border border-gray-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              onWheel={(e) => e.target.blur()}
            ></input>
            {errors.contactNumber && (
              <span className="text-sm text-red-500">
                {errors.contactNumber.message}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <label>Message</label>
            <textarea
              {...register("message", { required: "messsage is required" })}
              type=""
              placeholder="Enter your message"
              className="min-h-32 p-2 rounded-md border border-gray-200"
            ></textarea>
            {errors.message && (
              <span className="text-sm text-red-500">
                {errors.message.message}
              </span>
            )}
          </div>
          <button
            className={`text-base text-white font-bold w-full rounded-lg px-1 py-2 ${Loading ? "bg-gray-400 cursor-not-allowed" : "bg-violet-700 hover:bg-violet-800 hover:cursor-pointer"}`}
          >
            {Loading ? "Sending..." : "Contact Us"}
          </button>
        </form>
      </div>
    </div>
  );
};
