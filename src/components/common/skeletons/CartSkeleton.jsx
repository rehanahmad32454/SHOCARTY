import React from "react";

export const CartSkeleton = () => {
  return (
    <div className="w-full flex flex-col md:flex-row gap-4 justify-between">
      <div className="flex-1 flex flex-col gap-2 bg-white p-2 rounded-xl border border-gray-200">
        <div className="flex justify-between min-[400px]:flex-row flex-col">
          <div className="w-20 h-8 skeleton border border-gray-200 rounded-lg"></div>
          <div className="flex items-center gap-2">
            <div className="w-16 h-6 skeleton border border-gray-200 rounded-full"></div>
            <div className="w-28 h-8 skeleton border border-gray-200 rounded-full"></div>
          </div>
        </div>
        <div className="h-px border border-gray-200"></div>
        <div className="flex-1 rounded-lg flex flex-col gap-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="w-full p-4 flex flex-col min-[500px]:flex-row justify-between min-[500px]:items-center items-start gap-2 border border-gray-200 rounded-lg"
            >
              <div className="shrink-0 h-30 w-full min-[500px]:w-30 skeleton border border-gray-200 rounded-lg"></div>
              <div className="w-full flex flex-col gap-2 p-2">
                <div className="h-6 w-40 skeleton border border-gray-200 rounded-lg"></div>
                <div className="h-7 w-38 skeleton border border-gray-200 rounded-lg"></div>
                <div className="h-6.5 w-36 skeleton border border-gray-200 rounded-lg"></div>
              </div>
              <div className="h-8 w-28 rounded-full skeleton border border-gray-200"></div>
            </div>
          ))}
        </div>
      </div>
      <div className="md:w-53.5 w-full flex flex-col gap-2 bg-white h-fit sticky self-start top-16 p-4 rounded-xl border border-gray-200">
        <div className="w-full h-7 skeleton border border-gray-200 rounded-lg"></div>
        <div className="h-px border border-gray-200"></div>
        <div className="w-full flex justify-between">
          <div className="h-6 w-12 skeleton border border-gray-200 rounded-lg"></div>
          <div className="h-6 w-12 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="w-full flex justify-between">
          <div className="h-6 w-12 skeleton border border-gray-200 rounded-lg"></div>
          <div className="h-6 w-12 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="h-px border border-gray-200"></div>
        <div className="w-full flex justify-between">
          <div className="h-6 w-16 skeleton border border-gray-200 rounded-lg"></div>
          <div className="h-6 w-12 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="h-10 skeleton border border-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
};
