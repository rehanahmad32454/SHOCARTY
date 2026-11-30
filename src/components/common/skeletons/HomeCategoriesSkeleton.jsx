import React from "react";

export const HomeCategoriesSkeleton = () => {
  return (
    <div className="w-full">
      <div className="w-full flex flex-col gap-y-4">
        <div className="w-52 h-8 skeleton border border-gray-200 rounded-lg"></div>
        <div className="w-full rounded-xl grid gap-4 lg:grid-cols-6 md:grid-cols-3 min-[300px]:grid-cols-2 grid-cols-1">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex flex-col">
              <div className="h-40 skeleton border border-gray-200 rounded-lg"></div>
              <div className="mt-2 h-6 skeleton border border-gray-200 rounded-lg"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
