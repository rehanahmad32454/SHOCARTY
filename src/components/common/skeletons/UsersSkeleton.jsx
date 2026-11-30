import React from "react";

export const UsersSkeleton = () => {
  return (
    <div className="w-full">
      <div className="w-full p-4 flex flex-col gap-2 border border-gray-200 rounded-xl">
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="w-full p-2.5 rounded-lg border border-gray-200">
            <div className="w-full flex justify-between gap-2 items-center sm:flex-row flex-col">
              <div className="w-full flex sm:flex-row flex-col items-center gap-2">
                <div className="sm:w-14 sm:h-14 h-20 w-20 border border-gray-200 rounded-full skeleton"></div>
                <div className="w-full flex flex-col gap-2 items-center sm:items-start">
                  <div className="sm:w-[25%] w-28 h-6 skeleton border border-gray-200 rounded-lg"></div>
                  <div className="w-full flex flex-col items-center sm:items-start gap-1">
                    <div className="sm:w-[50%] w-52 h-6 skeleton border border-gray-200 rounded-lg"></div>
                    <div className="sm:w-[30%] w-38 h-6 skeleton border border-gray-200 rounded-lg"></div>
                    <div className="w-full flex">
                      <div className="w-full flex sm:justify-start justify-center gap-4">
                        <div className="sm:w-[16%] w-24 border border-gray-200 rounded-lg h-8 skeleton"></div>
                        <div className="sm:w-[16%] w-24 border border-gray-200 rounded-lg h-8 skeleton"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="h-6 w-6 border border-gray-200 rounded-full skeleton"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
