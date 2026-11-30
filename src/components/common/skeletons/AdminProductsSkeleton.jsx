import React from "react";

export const AdminProductsSkeleton = () => {
  return (
    <div className="w-full flex border border-gray-200 rounded-xl">
      <div className="w-full flex p-2 flex-col gap-2 rounded-lg">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="w-full flex justify-between md:flex-row flex-col gap-2 p-2 border border-gray-200 rounded-md"
          >
            <div className="w-full sm:flex-row flex-col flex gap-2">
              <div className="sm:w-32 w-full h-32 skeleton rounded-lg border border-gray-200"></div>
              <div className="flex flex-col gap-2 sm:w-[75%] w-full">
                <div className="h-8 rounded-lg w-full skeleton border border-gray-200"></div>
                <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
                <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
                <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
              </div>
            </div>
            <div className="md:w-fit md:flex-col justify-between md:justify-start flex-row w-full flex gap-2">
              <div className="h-8 w-21 rounded-lg skeleton border border-gray-200"></div>
              <div className="flex gap-1">
                <div className="h-10 w-10 skeleton border border-gray-200 rounded-lg"></div>
                <div className="h-10 w-10 skeleton border border-gray-200 rounded-lg"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
