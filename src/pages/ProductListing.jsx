import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getProducts } from "../services/operations/productApi";
import { useDispatch, useSelector } from "react-redux";
import { ProductCard } from "../components/products/ProductCard";
import { IoSearch } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
import { Pagination } from "../components/common/Pagination";
import { SearchBar } from "../components/common/SearchBar";
import { EmptyState } from "../components/common/EmptyState";
import { MdOutlineInventory2 } from "react-icons/md";
import { ProductSidebar } from "../components/products/ProductSidebar";
import { Footer } from "../components/common/Footer";
import { FiSliders } from "react-icons/fi";
import { MobileFilterDrawer } from "../components/products/MobileFilterDrawer";
import { ProductsCardsSkeleton } from "../components/common/skeletons/ProductsCardsSkeleton";
import { PAGINATION_LIMIT } from "../../src/data/pagination";
export const ProductListing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { productLoading, totalPages, products } = useSelector(
    (state) => state.product,
  );
  const dispatch = useDispatch();
  const [hide, setHide] = useState(false);
  const search = searchParams.get("search") || "";
  const categoryId = searchParams.get("categoryId");
  const price_min = searchParams.get("price_min");
  const price_max = searchParams.get("price_max");
  const sort = searchParams.get("sort");
  const raw = searchParams.get("page");
  const parsed = Number(raw);
  const page = Number.isInteger(parsed) && parsed > 0 ? parsed : 1;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setHide(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  useEffect(() => {
    dispatch(
      getProducts(
        search,
        categoryId,
        price_min,
        price_max,
        sort,
        page,
        PAGINATION_LIMIT,
      ),
    );
  }, [search, categoryId, price_min, price_max, sort, page, dispatch]);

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
    <div className="w-full mx-auto p-4">
      <div className="mx-auto flex flex-col gap-4 rounded-lg max-w-7xl">
        <div className="flex flex-col gap-2">
          <div className="text-4xl font-semibold">
            Discover Products You'll Love
          </div>
          <div className="text-gray-900">
            Explore our collection of quality products at great prices
          </div>
        </div>
        <SearchBar
          IoSearch={IoSearch}
          FaTimes={FaTimes}
          name={"search"}
          search={search}
          setUrl={true}
          placeholder="Search by product name or description..."
          borderColor={"focus:border-violet-500"}
        />
        <button
          className="sm:hidden cursor-pointer flex w-fit rounded-lg text-white items-center gap-2 px-2 py-1 bg-violet-700 hover:bg-violet-800 ease-in duration-200"
          onClick={() => setHide(!hide)}
        >
          <FiSliders className="rotate-90" size={14} />
          <span className="font-semibold">Filters</span>
        </button>
        <div className="w-full flex gap-2">
          <ProductSidebar />
          <div className="w-full overflow-y-auto hide-scrollbar rounded-xl">
            {productLoading ? (
              <ProductsCardsSkeleton />
            ) : products.length > 0 ? (
              <div className="flex flex-col gap-y-2 h-screen">
                <div className="w-full rounded-lg grid lg:grid-cols-4 gap-2 md:grid-cols-3 sm:grid-cols-2 grid-cols-1">
                  {products?.map((product) => (
                    <ProductCard key={product?._id} {...product} />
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
        <Footer />
      </div>
      <MobileFilterDrawer hide={hide} setHide={setHide} />
    </div>
  );
};
