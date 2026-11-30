import React from "react";
import countries from "../../../../data/country-code.json";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { setOrder, setStep } from "../../../../slices/orderSlice";

export const AddressSection = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();

  async function onSubmit(data) {
    const {
      fullName,
      address,
      countryCode,
      contactNumber,
      city,
      state,
      zipCode,
      country,
    } = data;
    const mobileNumber = countryCode.concat(contactNumber);
    dispatch(
      setOrder({
        fullName,
        address,
        contactNumber: mobileNumber,
        city,
        state,
        zipCode,
        country,
      }),
    );
    dispatch(setStep(2));
  }

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <div className="text-xl font-semibold">Add Delivery Details</div>
        <div className="text-gray-500">
          Enter your contact and address information for Delivery
        </div>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex gap-2 flex-col"
      >
        <div className="flex flex-col gap-y-1">
          <label>Enter full name</label>
          <input
            className="p-2 outline-1 rounded-md"
            type="text"
            {...register("fullName", { required: "Full name is required" })}
          ></input>
          {errors.fullName && (
            <span className="text-sm text-red-500">
              {errors.fullName.message}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-y-1">
          <label>Enter address</label>
          <input
            className="p-2 outline-1 rounded-md"
            type="text"
            {...register("address", { required: "address is required" })}
          ></input>
          {errors.address && (
            <span className="text-sm text-red-500">
              {errors.address.message}
            </span>
          )}
        </div>
        <div className="flex flex-col gap-y-1">
          <label>Enter contact number</label>
          <div className="w-full flex gap-x-4 flex-col md:flex-row gap-y-4">
            <select
              className="w-full md:w-[20%] p-2 outline-1 rounded-md"
              {...register("countryCode", { required: true })}
            >
              {countries.map((country, index) => (
                <option
                  value={`${country.code}`}
                  key={index}
                >{`${country.code} ${country.name}`}</option>
              ))}
            </select>
            <input
              className="flex-1 p-2 outline-1 rounded-md [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              type="number"
              {...register("contactNumber", {
                required: "Contact number is required",
              })}
            ></input>
          </div>
          {errors.contactNumber && (
            <span className="text-sm text-red-500">
              {errors.contactNumber.message}
            </span>
          )}
        </div>
        <div className="flex gap-x-4 flex-wrap gap-y-1">
          <div className="flex flex-1 flex-col gap-y-1">
            <label>Enter city</label>
            <input
              className="p-2 outline-1 rounded-md"
              type="text"
              {...register("city", { required: "city is required" })}
            ></input>
            {errors.city && (
              <span className="text-sm text-red-500">
                {errors.city.message}
              </span>
            )}
          </div>
          <div className="flex flex-col flex-1 gap-y-1">
            <label>Enter state</label>
            <input
              className="p-2 outline-1 rounded-md"
              type="text"
              {...register("state", { required: "state is required" })}
            ></input>
            {errors.state && (
              <span className="text-sm text-red-500">
                {errors.state.message}
              </span>
            )}
          </div>
        </div>
        <div className="flex md:flex-row flex-col gap-x-4 gap-y-2">
          <div className="flex md:w-[48%] w-full flex-col gap-y-1">
            <label>Enter zipcode</label>
            <input
              className="p-2 outline-1 rounded-md"
              type="text"
              {...register("zipCode", { required: "city is required" })}
            ></input>
            {errors.zipCode && (
              <span className="text-sm text-red-500">
                {errors.zipCode.message}
              </span>
            )}
          </div>
          <div className="flex md:w-[48%] w-full flex-col gap-y-1">
            <label>Select country</label>
            <select
              className="w-full p-2 outline-1 rounded-md"
              {...register("country", { required: "country is required" })}
            >
              {countries.map((country, index) => (
                <option
                  value={`${country.name}`}
                  key={index}
                >{`${country.name}`}</option>
              ))}
            </select>
          </div>
        </div>
        <button
          type="submit"
          className="mt-5 text-base w-full font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer px-1 py-2"
        >
          next
        </button>
      </form>
    </div>
  );
};
