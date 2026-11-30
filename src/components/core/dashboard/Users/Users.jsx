import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../../../services/operations/userApi";
import { useSearchParams } from "react-router-dom";
import { UserCard } from "./UserCard";
import { Pagination } from "../../../common/Pagination";
import { SearchBar } from "../../../common/SearchBar";
import { IoSearch } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
import { DashboardHeader } from "../../../common/DashboardHeader";
import { LuUsers } from "react-icons/lu";
import { EmptyState } from "../../../common/EmptyState";
import { UsersSkeleton } from "../../../common/skeletons/UsersSkeleton";
import { PAGINATION_LIMIT } from "../../../../../src/data/pagination";

export const Users = () => {
  const { users, totalPages, userLoading } = useSelector((state) => state.user);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const [refresh, setRefresh] = useState(0);
  const raw = searchParams.get("page");
  const parsed = Number(raw);
  const page = Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllUsers(search, page, PAGINATION_LIMIT));
  }, [search, page, refresh, dispatch]);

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
    }
    if (totalPages && page > totalPages) {
      setSearchParams(
        (params) => {
          params.set("page", totalPages);
          return params;
        },
        { replace: true },
      );
    }
  }, [page, totalPages]);

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl flex flex-col gap-y-4 p-2">
      <DashboardHeader
        title={"Manage users"}
        description={"Browse and manage your users."}
        icon={LuUsers}
        IconColor="text-violet-600"
        IconBgColor="bg-violet-200"
      />
      <div className="flex flex-col gap-y-2 border border-gray-200 p-2 rounded-lg">
        <div className="flex flex-col gap-y-1">
          <div className="text-lg font-bold">User list</div>
          <div className="text-sm text-gray-500">
            Find and manage your users
          </div>
          <SearchBar
            IoSearch={IoSearch}
            FaTimes={FaTimes}
            name="search"
            search={search}
            setUrl={true}
            placeholder="Search by user id or email..."
            borderColor={"focus:border-violet-500"}
          />
        </div>
        {userLoading ? (
          <UsersSkeleton />
        ) : users?.length > 0 ? (
          <div className="flex flex-col gap-y-2">
            {users &&
              users?.map((user) => (
                <UserCard key={user._id} {...user} setRefresh={setRefresh} />
              ))}
            {totalPages > 0 && (
              <Pagination
                page={page}
                totalPages={totalPages}
                prevPage={prevPage}
                nextPage={nextPage}
              />
            )}
          </div>
        ) : (
          <EmptyState
            icon={LuUsers}
            title={"No users found"}
            description={"Try a different search term"}
            IconColor="text-violet-600"
            IconBgColor="bg-violet-200"
            TitleColor="text-gray-800"
            DescriptionColor="text-gray-500"
          />
        )}
      </div>
    </div>
  );
};
