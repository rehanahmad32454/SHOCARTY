import React from "react";

export const ProductFilterSkeleton = () => {
  return (
    <div className="w-full">
      <div className="w-full flex flex-col gap-4">
        <div className="h-6 w-17 skeleton border border-gray-200 rounded-lg"></div>
        <div className="h-px skeleton border border-gray-200"></div>
        <div>
          <div className="h-4 w-15 skeleton border border-gray-200 rounded-lg"></div>
          <div className="h-8.5 w-full mt-0.5 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="h-px skeleton border border-gray-200"></div>
        <div className="flex flex-col gap-2">
          <div className="h-6 w-18 skeleton border border-gray-200 rounded-lg"></div>
          <div className="flex flex-col gap gap-2">
            {Array.from({ length: 10 }).map((_, index) => (
              <div
                key={index}
                className="h-6 w-full skeleton border border-gray-200 rounded-lg"
              ></div>
            ))}
          </div>
        </div>
        <div className="h-px skeleton border border-gray-200"></div>
        <div className="w-full flex flex-col gap-2">
          <div className="h-6 w-22 skeleton border border-gray-200 rounded-lg"></div>
          <div className="h-8 w-full skeleton border border-gray-200 rounded-lg"></div>
          <div className="w-full h-8 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="h-10 w-full skeleton border border-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
};
