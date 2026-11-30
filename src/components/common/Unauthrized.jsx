import React from "react";
import { IoArrowBack } from "react-icons/io5";
import { Link } from "react-router-dom";

export const Unauthrized = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="flex flex-col gap-2 justify-center items-center">
        <div className="sm:text-4xl text-3xl text-violet-600">401</div>
        <div className="sm:text-2xl text-xl font-semibold">Unauthrized Access</div>
        <div className="lg:text-base md:text-sm text-sm text-gray-500">
          You don't have permission to access this page.
        </div>
        <Link
          className="flex text-base justify-center items-center gap-2 text-white font-bold w-fit rounded-lg p-2 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer"
          to="/"
        >
          <IoArrowBack />
          home
        </Link>
      </div>
    </div>
  );
};
