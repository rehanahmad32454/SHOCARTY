import React from "react";
import useAuth from "../../../hooks/useAuth";
import { ACCOUNT_TYPE } from "../../../../src/utils/constants";
export const OrdersSkeleton = () => {
  const { user } = useAuth();

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl">
      <div className="flex flex-col gap-2">
        {Array.from({ length: 10 }).map((_, index) => (
          <div
            key={index}
            className="p-4 flex justify-between flex-col gap-y-4 border border-gray-200 rounded-lg"
          >
            <div className="flex justify-between sm:flex-row flex-col gap-2">
              <div className="w-40 h-4 border border-gray-200 rounded-lg skeleton"></div>
              <div className="w-28 h-8 border border-gray-200 rounded-lg skeleton"></div>
            </div>
            <div className="w-full h-px border border-gray-200"></div>
            <div className="p-2 grid md:grid-cols-3 min-[400px]:grid-cols-2 grid-cols-1 gap-2">
              <div className="flex w-full flex-col gap-1">
                <div className="w-36.5 h-5 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-28 h-6 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-18 h-5 skeleton border border-gray-200 rounded-lg"></div>
              </div>
              <div className="w-full flex flex-col gap-1">
                <div className="w-18 h-5 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-36.5 h-6 skeleton border border-gray-200 rounded-lg"></div>
              </div>
              <div className="w-full flex flex-col gap-1">
                <div className="md:hidden visible w-36.5 h-5 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-36.5 h-6 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-18 h-5 skeleton border border-gray-200 rounded-lg"></div>
              </div>
              <div className="w-full flex flex-col gap-1">
                <div className="w-36.5 h-5 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-28 h-6 skeleton border border-gray-200 rounded-lg"></div>
              </div>
              <div className="w-full flex flex-col gap-1">
                <div className="w-36.5 h-5 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-32 h-6 skeleton border border-gray-200 rounded-lg"></div>
              </div>
              <div className="w-full md:flex hidden flex-col gap-1">
                <div className="w-[50%] h-5 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-[45%] h-6 skeleton border border-gray-200 rounded-lg"></div>
              </div>
            </div>
            <div className="w-full h-px border border-gray-200"></div>
            <div className="h-[33.6px] skeleton border border-gray-200 rounded-lg"></div>
            {user?.role === ACCOUNT_TYPE.ADMIN && (
              <div className="w-48 h-6 skeleton border border-gray-200 rounded-lg"></div>
            )}
            {user?.role === ACCOUNT_TYPE.ADMIN && (
              <div className="w-full flex min-[400px]:flex-row flex-col gap-2">
                <div className="w-[50%] h-8 skeleton border border-gray-200 rounded-lg"></div>
                <div className="w-[50%] h-8 skeleton border border-gray-200 rounded-lg"></div>
              </div>
            )}
            {user?.role == ACCOUNT_TYPE.CUSTOMER && (
              <div className="w-full flex gap-2">
                <div className="w-full h-10 skeleton border border-gray-200 rounded-lg"></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
