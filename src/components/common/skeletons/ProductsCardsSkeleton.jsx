import React from "react";

export const ProductsCardsSkeleton = () => {
  return (
    <div className="w-full h-screen">
      <div className="grid gap-2 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="rounded-lg flex flex-col gap-2 border border-gray-200 skeleton"
          >
            <div className="h-52 p-2"></div>
            <div className="flex flex-col">
              <div className="h-6 w-full border border-gray-200 skeleton rounded-lg"></div>
              <div className="h-6 w-full border border-gray-200 skeleton rounded-lg"></div>
              <div className="h-7 w-20 border border-gray-200 skeleton rounded-lg"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
