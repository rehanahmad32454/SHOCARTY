import React from "react";

export const EditCategorySkeleton = () => {
  return (
    <div className="w-md h-screen flex flex-col gap-2 rounded-xl mx-auto">
      <div className="h-8 w-56 skeleton rounded-lg"></div>
      <div className="flex flex-col gap-2 bg-white border border-gray-200 p-2 rounded-lg">
        <div className="flex flex-col gap-2">
          <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
          <div className="h-10 skeleton rounded-lg border border-gray-200"></div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
          <div className="h-64 skeleton rounded-lg border border-gray-200"></div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
          <div className="h-32 skeleton rounded-lg border border-gray-200"></div>
        </div>
        <div className="h-10 skeleton border border-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
};