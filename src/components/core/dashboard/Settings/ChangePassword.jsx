import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { changePassword } from "../../../../services/operations/authApi";
import { useDispatch, useSelector } from "react-redux";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

export const ChangePassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);

  function onSubmit(data) {
    dispatch(changePassword(data.currentPassword, data.newPassword));
  }

  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  return (
    <div className="w-full flex flex-col gap-2 border border-gray-200 bg-white p-2 rounded-xl">
      <div className="pl-2 pt-2 text-lg font-semibold">Change Password</div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full p-2 flex flex-col gap-y-4"
      >
        <div className="flex flex-1 justify-between gap-4 flex-wrap">
          <div className="relative flex flex-col flex-1 gap-y-1">
            <label>Current password</label>
            <input
              placeholder="Enter current password"
              {...register("currentPassword", {
                required: "Current password is required",
              })}
              className="p-2 border-2 border-gray-200 rounded-md pr-8"
              type={showPassword ? "text" : "password"}
            ></input>
            {errors.currentPassword && (
              <span className="text-sm text-red-500">
                {errors.currentPassword.message}
              </span>
            )}
            {showPassword ? (
              <FaRegEye
                size={20}
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500 absolute top-10 right-2"
              />
            ) : (
              <FaRegEyeSlash
                size={20}
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-gray-500 absolute top-10 right-2"
              />
            )}
          </div>
          <div className="relative flex flex-col flex-1 gap-y-1">
            <label>New password</label>
            <input
              placeholder="Enter new password"
              {...register("newPassword", {
                required: "New password is required",
              })}
              className="p-2 border-2 border-gray-200 rounded-md pr-8"
              type={showNewPassword ? "text" : "password"}
            ></input>
            {errors.newPassword && (
              <span className="text-sm text-red-500">
                {errors.newPassword.message}
              </span>
            )}
            {showNewPassword ? (
              <FaRegEye
                size={20}
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="cursor-pointer text-gray-500 absolute top-10 right-2"
              />
            ) : (
              <FaRegEyeSlash
                size={20}
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="cursor-pointer text-gray-500 absolute top-10 right-2"
              />
            )}
          </div>
        </div>
        <div className="rouded-b-md flex justify-end">
          <button
            className={`ease-in duration-200 font-semibold rounded-lg text-white ${loading ? "bg-gray-400 cursor-not-allowed" : "active:scale-95 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer"} p-2`}
            disabled={loading}
          >
            Change password
          </button>
        </div>
      </form>
    </div>
  );
};
