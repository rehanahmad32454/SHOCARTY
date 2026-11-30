import React, { useEffect, useState } from "react";
import { getAllProducts } from "../../../../services/operations/productApi";
import { useDispatch, useSelector } from "react-redux";
import { ProductCard } from "./ProductCard";
import { Pagination } from "../../../common/Pagination";
import { useSearchParams } from "react-router-dom";
import { SearchBar } from "../../../common/SearchBar";
import { FaTimes } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { DashboardHeader } from "../../../common/DashboardHeader";
import { MdOutlineInventory2 } from "react-icons/md";
import { EmptyState } from "../../../common/EmptyState";
import { AdminProductsSkeleton } from "../../../common/skeletons/AdminProductsSkeleton";
import { PAGINATION_LIMIT } from "../../../../../src/data/pagination";
export const Products = () => {
  const dispatch = useDispatch();
  const [refresh, setRefresh] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const raw = searchParams.get("page");
  const parsed = Number(raw);
  const page = Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
  const { productLoading, totalPages, products } = useSelector(
    (state) => state.product,
  );

  useEffect(() => {
    dispatch(getAllProducts(search, page, PAGINATION_LIMIT));
  }, [search, page, refresh, dispatch]);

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
    <div className="mx-auto p-2 w-full bg-white flex flex-col gap-y-4 rounded-xl border border-gray-200">
      <DashboardHeader
        title={"Manage Products"}
        description={"Browse and manage your products."}
        icon={MdOutlineInventory2}
        IconColor="text-violet-700"
        IconBgColor="bg-violet-200"
      />
      <div className="flex flex-col gap-y-2 p-2 rounded-lg border border-gray-200">
        <div className="flex flex-col gap-y-1">
          <div className="text-lg font-bold">Product list</div>
          <div className="text-sm text-gray-500">
            Find and update your products
          </div>
          <SearchBar
            IoSearch={IoSearch}
            FaTimes={FaTimes}
            name="search"
            search={search}
            setUrl={true}
            placeholder="Search by product name or description..."
            borderColor={"focus:border-violet-500"}
          />
        </div>
        {productLoading ? (
          <AdminProductsSkeleton />
        ) : products?.length > 0 ? (
          <div className="flex flex-col gap-y-2">
            <div className="w-full rounded-xl flex justify-center gap-4 flex-wrap">
              {products?.map((p) => (
                <ProductCard key={p._id} {...p} setRefresh={setRefresh} />
              ))}
            </div>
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
            icon={MdOutlineInventory2}
            title={"No Products found"}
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
