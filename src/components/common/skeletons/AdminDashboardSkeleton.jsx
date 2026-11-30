import React from "react";

export const AdminDashboardSkeleton = () => {
  return (
    <div className="w-full">
      <div className="w-full flex flex-col gap-2 rounded-xl">
        <div className="flex flex-col gap-2">
          <div className="w-25 h-8 skeleton border border-gray-200 rounded-lg"></div>
          <div className="w-32 h-6 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="bg-white p-2 grid sm:grid-cols-2 grid-cols-1 gap-2 border border-gray-200 rounded-xl">
          <div className="flex flex-col gap-1 border border-gray-200 p-1 rounded-lg">
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-7 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
          </div>
          <div className="flex flex-col gap-1 border border-gray-200 p-1 rounded-lg">
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-7 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
          </div>
          <div className="flex flex-col gap-1 border border-gray-200 p-1 rounded-lg">
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-7 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
          </div>
          <div className="flex flex-col gap-1 border border-gray-200 p-1 rounded-lg">
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-7 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-5 skeleton border border-gray-200 rounded-lg"></div>
          </div>
        </div>
        <div className="flex flex-col gap-2 bg-white border border-gray-200 p-2 rounded-xl">
          <div className="flex justify-between">
            <div className="w-25 h-7 border skeleton border-gray-200 rounded-lg"></div>
            <div className="w-20 h-7 border skeleton border-gray-200 rounded-lg"></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-2">
            <div className="h-10 border skeleton border-gray-200 rounded-lg"></div>
            <div className="h-10 border skeleton border-gray-200 rounded-lg"></div>
            <div className="h-10 border skeleton border-gray-200 rounded-lg"></div>
            <div className="h-10 border skeleton border-gray-200 rounded-lg"></div>
            <div className="h-10 border skeleton border-gray-200 rounded-lg"></div>
            <div className="h-10 border skeleton border-gray-200 rounded-lg"></div>
          </div>
        </div>
        <div className="bg-white flex flex-col gap-2 rounded-xl p-2">
          <div className="w-full bg-white h-75 border skeleton border-gray-200 rounded-lg"></div>
          <div className="w-full bg-white h-7 border skeleton border-gray-200 rounded-lg"></div>
          <div className="w-full bg-white h-5 border skeleton border-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};
