import React, { useEffect, useState } from "react";
import { OrderCard } from "./OrderCard";
import { useDispatch, useSelector } from "react-redux";
import { getOrders } from "../../../../services/operations/orderApi";
import { useSearchParams } from "react-router-dom";
import { Pagination } from "../../../common/Pagination";
import { IoSearch } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
import { SearchBar } from "../../../common/SearchBar";
import { DashboardHeader } from "../../../common/DashboardHeader";
import { LuShoppingBag } from "react-icons/lu";
import { ACCOUNT_TYPE } from "../../../../utils/constants";
import { EmptyState } from "../../../common/EmptyState";
import { OrdersSkeleton } from "../../../common/skeletons/OrdersSkeleton";
import { PAGINATION_LIMIT } from "../../../../../src/data/pagination";
export const Orders = () => {
  const dispatch = useDispatch();
  const [refresh, setRefresh] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const raw = searchParams.get("page");
  const parsed = Number(raw);
  const page = Number.isInteger(parsed) && parsed > 0 ? parsed : 1;

  const { user } = useSelector((state) => state.auth);
  const { orderLoading, orders, totalPages } = useSelector(
    (state) => state.order,
  );

  useEffect(() => {
    dispatch(getOrders(search, page, PAGINATION_LIMIT));
  }, [search, refresh, page, dispatch]);

  useEffect(() => {
    const isInvalid = !Number.isInteger(parsed) || parsed <= 0;
    if (isInvalid) {
      setSearchParams(
        (params) => {
          params.set("page", "1");
          return params;
        },
        { replace: true },
      );
    } else if (totalPages && page > totalPages) {
      setSearchParams(
        (params) => {
          params.set("page", totalPages);
          return params;
        },
        { replace: true },
      );
    }
  }, [page, totalPages]);

  const prevPage = () => {
    setSearchParams(
      (params) => {
        params.set("page", String(page - 1));
        return params;
      },
      { replace: true },
    );
  };

  const nextPage = () => {
    setSearchParams(
      (params) => {
        params.set("page", String(page + 1));
        return params;
      },
      { replace: true },
    );
  };

  return (
    <div className="w-full p-4">
      <div className="mx-auto border border-gray-200 rounded-xl p-2 bg-white flex flex-col gap-y-2 max-w-7xl">
        <DashboardHeader
          title={`${user?.role === ACCOUNT_TYPE.ADMIN ? "Manage Orders" : "My Orders"}`}
          description={`${user?.role === ACCOUNT_TYPE.ADMIN ? "Browse and manage your Orders." : "Search and view your order details."}`}
          icon={LuShoppingBag}
          IconColor="text-violet-700"
          IconBgColor="bg-violet-200"
        />
        <div className="flex flex-col gap-y-2 border border-gray-200 p-2 rounded-lg">
          <div className="flex flex-col gap-y-1">
            <div className="text-lg font-bold">Order list</div>
            <div className="text-sm text-gray-500">
              {user?.role === ACCOUNT_TYPE.ADMIN
                ? "Find and manage customer orders."
                : "Find and view your order details."}
            </div>
            <SearchBar
              IoSearch={IoSearch}
              FaTimes={FaTimes}
              name="search"
              search={search}
              setUrl={true}
              placeholder="Search by order id..."
              borderColor={"focus:border-violet-500"}
            />
          </div>
          {orderLoading ? (
            <OrdersSkeleton />
          ) : orders?.length > 0 ? (
            <div className="flex flex-col gap-y-2">
              <div className="w-full flex gap-2 flex-wrap">
                {orders?.map((order) => (
                  <OrderCard
                    {...order}
                    key={order._id}
                    setRefresh={setRefresh}
                  />
                ))}
              </div>
              <Pagination
                page={page}
                totalPages={totalPages}
                prevPage={prevPage}
                nextPage={nextPage}
              />
            </div>
          ) : (
            <EmptyState
              icon={LuShoppingBag}
              title={"No Orders found"}
              description={"Try a different search term"}
              IconColor="text-violet-600"
              IconBgColor="bg-violet-200"
              TitleColor="text-gray-800"
              DescriptionColor="text-gray-500"
            />
          )}
        </div>
      </div>
    </div>
  );
};
