import React from "react";

export const EditProductSkeleton = () => {
  return (
    <div className="lg:w-11/12 w-md mx-auto flex flex-col gap-2 p-4">
      <div className="h-8 w-56 skeleton rounded-lg"></div>
      <div className="lg:flex-row flex-col-reverse flex justify-between gap-4 bg-white border border-gray-200 rounded-xl p-4">
        <div className="lg:w-[49%] flex flex-col gap-2 border border-gray-200 p-4 rounded-xl">
          <div className="flex flex-col gap-2">
            <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
            <div className="h-10 skeleton rounded-lg border border-gray-200"></div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
            <div className="h-32 skeleton rounded-lg border border-gray-200"></div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
            <div className="h-9 skeleton rounded-lg border border-gray-200"></div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
            <div className="h-9 skeleton rounded-lg border border-gray-200"></div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
            <div className="h-55.5 skeleton rounded-lg border border-gray-200"></div>
          </div>
          <div className="flex flex-col gap-2 rounded-lg">
            <div className="flex flex-col gap-2 ">
              <div className="h-4 w-[50%] skeleton rounded-lg border border-gray-200"></div>
              <div className="h-20 skeleton rounded-lg border border-gray-200"></div>
            </div>
            <div className="flex flex-wrap gap-2 rounded-lg">
              <div className="h-24 w-24 rounded-lg skeleton border border-gray-200"></div>
              <div className="h-24 w-24 rounded-lg skeleton border border-gray-200"></div>
              <div className="h-24 w-24 rounded-lg skeleton border border-gray-200"></div>
              <div className="h-24 w-24 rounded-lg skeleton border border-gray-200"></div>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-10 skeleton border border-gray-200 rounded-lg"></div>
          </div>
        </div>
        <div className="lg:w-[49%] w-full p-4 border border-gray-200 rounded-lg lg:sticky top-4 self-start flex flex-col gap-2 pt-8">
          <div className="h-8  skeleton rounded-lg border border-gray-200"></div>
          <div className="flex flex-col gap-1">
            <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
            <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
            <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
            <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
            <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
            <div className="h-4 skeleton rounded-lg border border-gray-200"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
