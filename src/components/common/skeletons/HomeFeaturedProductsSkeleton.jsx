import React from "react";

export const HomeFeaturedProductsSkeleton = () => {
  return (
    <div className="w-full rounded-xl">
      <div className="w-full flex flex-col gap-y-4">
        <div className="flex justify-between">
          <div className="h-8 w-40 skeleton border border-gray-200 rounded-lg"></div>
          <div className="h-8 w-19 skeleton border border-gray-200 rounded-lg"></div>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 min-[500px]:grid-cols-2 grid-cols-1 gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex flex-col gap-0.5">
              <div className="w-full p-2 h-52 skeleton border border-gray-200 rounded-lg"></div>
              <div className="h-6 w-full skeleton border border-gray-200 rounded-lg"></div>
              <div className="h-5 w-full skeleton border border-gray-200 rounded-lg"></div>
              <div className="h-7 w-full skeleton border border-gray-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
