import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../../hooks/useAuth";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../../../../services/operations/userApi";
import { ChangePassword } from "./ChangePassword";
import { GENDER_OPTIONS } from "../../../../../src/data/genderOptions";
export const Profile = () => {
  const [profilePreview, setProfilePreview] = useState(null);
  const profileImageRef = useRef(null);
  const dispatch = useDispatch();
  const { user } = useAuth();
  const {
    watch,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { userLoading } = useSelector((state) => state.user);

  useEffect(() => {
    setValue("firstName", user?.firstName);
    setValue("lastName", user?.lastName);
    setValue("image", user?.image);
    setValue("email", user?.email);
    setValue("about", user?.additionalDetails?.about);
    setValue("contactNumber", user?.additionalDetails?.contactNumber);
    setValue("gender", user?.additionalDetails?.gender);
    setValue("dateOfBirth", user?.additionalDetails?.dateOfBirth);
  }, [user]);

  const profilePic = watch("image");

  function addProfilePic(f) {
    if (typeof file === "string") {
    } else {
      if (f.file) {
        URL.revokeObjectURL(f.url);
      }
    }
    const supportedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (supportedTypes.includes(f.type)) {
      setValue("image", f, {
        shouldValidate: true,
        shouldDirty: true,
      });
    } else {
      toast.error("Unsupported file types");
    }
  }

  useEffect(() => {
    if (profilePreview) {
      if (profilePreview.file) URL.revokeObjectURL(profilePreview.url);
    }
    if (!profilePreview) {
      setProfilePreview(null);
    }
    if (typeof profilePic === "string") {
      setProfilePreview({
        id: profilePic,
        url: profilePic,
      });
    } else if (profilePic instanceof File) {
      setProfilePreview({
        id: profilePic.name + Math.random().toString(36).slice(2),
        url: URL.createObjectURL(profilePic),
      });
    }
  }, [profilePic]);

  async function onSubmit(data) {
    const formData = new FormData();
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("image", data.image);
    formData.append("about", data.about);
    formData.append("contactNumber", data.contactNumber);
    formData.append("gender", data.gender);
    formData.append("dateOfBirth", data.dateOfBirth);
    dispatch(updateUser(formData));
  }

  return (
    <div className="w-full">
      <h1 className="text-2xl font-medium">Edit Profile</h1>
      <div className="flex flex-col gap-4">
        <form className="pt-4" onSubmit={handleSubmit(onSubmit)}>
          <div className="w-full flex border border-gray-200 justify-center items-center sm:items-center sm:justify-start p-8 bg-violet-200 rounded-t-xl">
            <div className="flex sm:flex-row flex-col gap-4 items-center">
              <input
                ref={profileImageRef}
                type="file"
                id="image"
                accept="image/jpeg,image/jpg,image/png"
                className="hidden"
                onChange={(e) => {
                  addProfilePic(e.target.files?.[0]);
                  e.target.value == "";
                }}
              />
              {profilePreview && (
                <div className="h-16 w-16 rounded-full bg-white ring-2 ring-violet-500">
                  <img
                    loading="lazy"
                    className="rounded-full h-full w-full object-contain"
                    src={profilePreview.url}
                  ></img>
                </div>
              )}
              <div className="flex sm:items-start items-center flex-col gap-y-2">
                <div className="text-lg">Change Profile Picture</div>
                <button
                  className="cursor-pointer ease-in duration-200 active:scale-95 text-white w-fit px-3 py-1 rounded-lg bg-violet-700 hover:bg-violet-800 transition-colors"
                  type="button"
                  onClick={() => profileImageRef.current.click()}
                >
                  select
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-y-4 border border-gray-200 rounded-b-xl bg-white p-4">
            <div className="text-lg font-semibold">Personal Information</div>
            <div className="w-full flex gap-x-4 flex-wrap">
              <div className="flex flex-col flex-1 gap-y-1">
                <label>First Name</label>
                <input
                  className="p-2 border-2 border-gray-200 rounded-md"
                  placeholder="Enter your first name"
                  type="text"
                  {...register("firstName", { required: true })}
                ></input>
                {errors.firstName && <span>first name is required</span>}
              </div>
              <div className="flex flex-col flex-1 gap-y-1">
                <label>Last Name</label>
                <input
                  className="p-2 border-2 border-gray-200 rounded-md"
                  placeholder="Enter your last name"
                  type="text"
                  {...register("lastName", { required: true })}
                ></input>
                {errors.lastName && <span>last name is required</span>}
              </div>
            </div>
            <div className="w-full flex">
              <div className="w-full flex flex-col gap-y-1">
                <label>Email</label>
                <input
                  className="bg-gray-50 p-2 border-2 border-gray-200 rounded-md"
                  placeholder="Enter your email"
                  type="email"
                  {...register("email", { required: true })}
                  disabled
                ></input>
                {errors.email && <span>email is required</span>}
                <div className="text-sm text-gray-400">
                  Email cannot be changed
                </div>
              </div>
            </div>
            <div className="w-full flex flex-col gap-y-1">
              <div>Account Type</div>
              <div className="bg-gray-50 p-2 border-2 border-gray-200 rounded-md">
                {user?.role}
              </div>
              <div className="text-sm text-gray-400">
                Account type cannot be changed
              </div>
            </div>
            <div className="w-full flex">
              <div className="w-full flex flex-col gap-y-1">
                <label>About</label>
                <textarea
                  className="min-h-32 p-2 border-2 border-gray-200 rounded-md"
                  placeholder="Enter about yourself"
                  type="text"
                  {...register("about")}
                ></textarea>
              </div>
            </div>
            <div className="flex gap-x-4 flex-wrap">
              <div className="flex flex-col flex-1 gap-y-1">
                <label>Contact Number</label>
                <input
                  placeholder="Enter contact number"
                  className="p-2 border-2 border-gray-200 rounded-md [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  type="number"
                  {...register("contactNumber")}
                ></input>
              </div>
              <div className="flex flex-col flex-1 gap-y-1">
                <label>Gender</label>
                <select
                  className="p-2 border-2 border-gray-200 rounded-md"
                  {...register("gender")}
                >
                  <option value="" disabled>
                    Choose gender
                  </option>
                  {GENDER_OPTIONS.map((gender) => (
                    <option key={gender.id} value={gender.value}>
                      {gender.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-y-1">
              <label>Date of Birth</label>
              <input
                placeholder="DD-MM-YYYY"
                max={new Date().toLocaleDateString("en-CA")}
                className="p-2 border-2 border-gray-200 rounded-md"
                type="date"
                {...register("dateOfBirth")}
              ></input>
            </div>
            <div className="flex flex-row-reverse ease-in duration-200">
              <button
                disabled={userLoading}
                className={`font-semibold rounded-lg text-white ${userLoading ? "bg-gray-400 cursor-not-allowed" : "active:scale-95 bg-violet-700 hover:bg-violet-800 cursor-pointer"} p-2`}
                type="submit"
              >
                save
              </button>
            </div>
          </div>
        </form>
        <ChangePassword />
      </div>
    </div>
  );
};
