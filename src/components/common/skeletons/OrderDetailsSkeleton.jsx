import React from "react";

export const OrderDetailsSkeleton = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 p-4 border border-gray-200 rounded-xl">
        <div className="flex flex-col gap-2">
          <div className="flex gap-4">
            <div className="w-10 h-10 skeleton border border-gray-200 rounded-lg"></div>
            <div className="w-28 h-10 skeleton border border-gray-200 rounded-lg"></div>
          </div>
          <div className="h-5 w-52 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="h-px border border-gray-200"></div>
        <div className="p-2 flex gap-1 sm:flex-row flex-col">
          <div className="flex-1">
            <div className="flex flex-col gap-1">
              <div className="w-20 h-5 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-24 h-6 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-28 h-5 skeleton border border-gray-200 rounded-lg"></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-col gap-1">
              <div className="w-32 h-5 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-20 h-6 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-36 h-5 skeleton border border-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
        <div className="h-px border border-gray-200"></div>
        <div className="flex gap-1 sm:flex-row flex-col p-2">
          <div className="flex-1">
            <div className="flex flex-col gap-1">
              <div className="w-28 h-5 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-16 h-6 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-40 h-5 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-12 h-5 skeleton border border-gray-200 rounded-lg"></div>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex flex-col gap-1">
              <div className="w-32 h-5 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-36 h-8 skeleton border border-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
        <div className="h-px border border-gray-200"></div>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex flex-col gap-2">
            <div className="h-7 skeleton w-32 skeleton border border-gray-200 rounded-lg"></div>
            <div className="flex sm:flex-row flex-col w-full gap-2">
              <div className="sm:w-24 w-full h-24 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-full flex flex-col gap-1">
                <div className="w-full h-7 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-28 h-6 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-28 h-6 skeleton border border-gray-200 rounded-lg"></div>
              </div>
            </div>
            <div className="h-px border border-gray-200"></div>
          </div>
        ))}
        <div className="p-2">
          <div className="flex flex-col gap-2">
            <div className="w-30 h-7 skeleton border border-gray-200 rounded-lg"></div>
            <div className="h-px border border-gray-200"></div>
            <div className="flex justify-between">
              <div className="w-15.5 h-6 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-10 h-6 skeleton border border-gray-200 rounded-lg"></div>
            </div>
            <div className="flex justify-between">
              <div className="w-15.5 h-6 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-12 h-6 skeleton border border-gray-200 rounded-lg"></div>
            </div>
            <div className="h-px border border-gray-200"></div>
            <div className="flex justify-between">
              <div className="w-40 h-6 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-16 h-6 skeleton border border-gray-200 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
