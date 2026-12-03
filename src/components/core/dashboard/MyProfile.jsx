import React from "react";
import useAuth from "../../../hooks/useAuth";
import { Link } from "react-router-dom";
import { MdEdit } from "react-icons/md";
import { dateOfBirthFormatter } from "../../../utils/dateOfBirthFormatter";

export const MyProfile = () => {
  const { user } = useAuth();
  return (
    <div className="w-full">
      <h1 className="text-2xl font-medium">My Profile</h1>
      <div className="mt-4 bg-violet-200 border border-gray-200 p-8 rounded-t-xl">
        <div className="flex gap-4 sm:items-center items-start justify-between flex-col sm:flex-row">
          <div className="flex gap-x-4 flex-col sm:flex-row">
            <div className="w-16 h-16 rounded-full bg-white ring-2 ring-violet-500">
              <img
                className="w-full h-full rounded-full object-contain"
                src={user?.image}
                alt={user?.firstName}
                loading="lazy"
              />
            </div>
            <div className="flex flex-col">
              <div className="text-xl font-bold">{`${user?.firstName} ${user?.lastName}`}</div>
              <div className="break-all">{user?.email}</div>
              <span className="w-fit px-2 py-1 rounded-3xl bg-violet-300 text-violet-800">
                {user?.role}
              </span>
            </div>
          </div>
          <Link
            className="bg-violet-700 text-white hover:bg-violet-800 ease-in duration-100 px-2 py-1 rounded-md flex items-center gap-x-1"
            to="/dashboard/setting"
          >
            <span className="font-medium">Edit</span>
            <MdEdit size={20} />
          </Link>
        </div>
      </div>
      <div className="bg-white border border-gray-200 p-8 rounded-b-xl">
        <div className="flex flex-col gap-y-5">
          <div className="flex flex-col gap-y-4">
            <div className="text-xl font-bold">About</div>
            <div className="break-all bg-gray-50 px-2 py-4 rounded-md">
              {user?.additionalDetails?.about
                ? user?.additionalDetails?.about
                : "Write something about yourself"}
            </div>
          </div>
          <div className="flex flex-col gap-y-4">
            <div className="text-xl font-bold">Personal Details</div>
            <div className="flex justify-between gap-4 md:flex-row flex-col">
              <div className="flex-1 bg-gray-50 px-2 py-4 rounded-md">
                <div className="text-gray-500">First Name</div>
                <div>{user?.firstName}</div>
              </div>
              <div className="flex-1 bg-gray-50 px-2 py-4 rounded-md">
                <div className="text-gray-500">Last Name</div>
                <div>{user?.lastName}</div>
              </div>
            </div>
            <div className="flex gap-x-4 justify-between gap-4 md:flex-row flex-col">
              <div className="flex-1 text-sm md:text-base bg-gray-50 px-2 py-4 rounded-md">
                <div className="text-gray-500">Email</div>
                <div className="break-all">{user?.email}</div>
              </div>
              <div className="flex-1 bg-gray-50 px-2 py-4 rounded-md">
                <div className="text-gray-500">Contact Number</div>
                {user?.additionalDetails?.contactNumber &&
                user.additionalDetails.contactNumber !== "null" &&
                user.additionalDetails.contactNumber !== "undefined"
                  ? user.additionalDetails.contactNumber
                  : "Add contact number"}
              </div>
            </div>
            <div className="flex gap-4 justify-between md:flex-row flex-col">
              <div className="flex-1 bg-gray-50 px-2 py-4 rounded-md">
                <div className="text-gray-500">Gender</div>
                <div>
                  {user?.additionalDetails?.gender &&
                  user.additionalDetails.gender !== "null" &&
                  user.additionalDetails.gender !== "undefined"
                    ? user.additionalDetails.gender
                    : "Add gender"}
                </div>
              </div>
              <div className="flex-1 bg-gray-50 px-2 py-4 rounded-md">
                <div className="text-gray-500">Date of Birth</div>
                <div>
                  {user?.additionalDetails?.dateOfBirth &&
                  user.additionalDetails.dateOfBirth !== "null" &&
                  user.additionalDetails.dateOfBirth !== "undefined"
                    ? dateOfBirthFormatter(user.additionalDetails.dateOfBirth)
                    : "Add date of birth"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
