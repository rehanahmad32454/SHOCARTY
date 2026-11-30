import React from "react";

export const ProductDetailsSkeleton = () => {
  return (
    <div className="w-full flex flex-col gap-2">
      <div className="w-28 h-3 border border-gray-200 rounded-lg skeleton"></div>
      <div className="w-full flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <div className="flex flex-col gap-4 h-full">
            <div className="w-full p-2 rounded-lg lg:h-120 sm:h-100 h-80 border border-gray-200 skeleton"></div>
            <div className="flex gap-2 flex-wrap">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-20 w-20 rounded-lg border border-gray-200 skeleton"
                ></div>
              ))}
            </div>
          </div>
        </div>
        <div className="rounded-lg h-fit flex-1 flex flex-col gap-4 p-4 bg-white">
          <div className="flex flex-col gap-2">
            <div className="h-8 border border-gray-200 skeleton rounded-lg"></div>
            <div className="h-7 w-24 border border-gray-200 skeleton rounded-lg"></div>
            <div className="h-6 w-40 border border-gray-200 skeleton rounded-lg"></div>
          </div>
          <div className="h-px border border-gray-200 skeleton"></div>
          <div className="flex flex-col gap-0.5">
            <div className="w-48 h-7 border border-gray-200 skeleton rounded-lg"></div>
            <div className="flex flex-col gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <div
                  key={index}
                  className="h-7 border border-gray-200 skeleton rounded-lg"
                ></div>
              ))}
            </div>
          </div>
          <div className="w-full h-9 border rounded-lg border-gray-200 skeleton"></div>
        </div>
      </div>
    </div>
  );
};
