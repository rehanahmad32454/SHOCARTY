import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { getCategories } from "../../services/operations/categoryApi";
import { useForm } from "react-hook-form";
import { FiSliders } from "react-icons/fi";
import { RxCross1 } from "react-icons/rx";
import { ProductFilterSkeleton } from "../common/skeletons/ProductFilterSkeleton";
import { SORT_OPTIONS } from "../../../src/data/sortOptions";

export const ProductFilterForm = ({ setHide }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  const price_min = searchParams.get("price_min");
  const price_max = searchParams.get("price_max");
  const sort = searchParams.get("sort");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const hasActiveFilter = price_max || price_min || sort || categoryId;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      sort: sort,
      categoryId: categoryId,
      price_min: price_min,
      price_max: price_max,
    },
  });
  useEffect(() => {
    reset({
      sort: sort || "",
      categoryId: categoryId || "",
      price_min: price_min || "",
      price_max: price_max || "",
    });
  }, [sort, categoryId, price_min, price_max, reset]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        const res = await getCategories();
        setCategories(res?.data?.data?.category);
      } catch (error) {
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  function onSubmit(data) {
    const params = new URLSearchParams(searchParams);
    if (data.sort) {
      params.set("sort", data.sort);
    } else {
      params.delete("sort");
    }
    if (data.categoryId) {
      params.set("categoryId", data.categoryId);
    } else {
      params.delete("categoryId");
    }
    if (data.price_min) {
      params.set("price_min", data.price_min);
    } else {
      params.delete("price_min");
    }
    if (data.price_max) {
      params.set("price_max", data.price_max);
    } else {
      params.delete("price_max");
    }
    params.set("page", "1");
    setSearchParams(params, { replace: true });
    setHide?.(false);
  }

  function clearFilter() {
    reset({
      sort: "",
      categoryId: "",
      price_min: "",
      price_max: "",
    });
    const params = new URLSearchParams(searchParams);
    ["sort", "categoryId", "price_min", "price_max"].map((key) => {
      params.delete(key);
    });
    params.set("page", "1");
    setSearchParams(params, { replace: true });
  }

  return (
    <form className="w-full" onSubmit={handleSubmit(onSubmit)}>
      <div className="bg-white rounded-lg p-2">
        {!loading ? (
          categories && categories.length > 0 ? (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between">
                <div className="flex items-center gap-2">
                  <FiSliders className="rotate-90 text-violet-800" size={14} />
                  <span className="font-semibold">Filters</span>
                </div>
                <div className="flex items-center gap-4">
                  {hasActiveFilter && (
                    <button
                      type="button"
                      className="text-sm cursor-pointer hover:underline text-violet-800"
                      onClick={() => clearFilter()}
                    >
                      Clear
                    </button>
                  )}
                  <RxCross1
                    strokeWidth={1.8}
                    className="flex items-center visible sm:hidden cursor-pointer"
                    onClick={() => setHide(false)}
                  />
                </div>
              </div>
              <div className="h-px border border-gray-100"></div>
              <div className="w-full">
                <label className="font-bold">Sort By</label>
                <select
                  className="w-full text-sm border border-gray-100 rounded-lg pt-2 pb-2"
                  defaultValue=""
                  {...register("sort")}
                >
                  <option disabled value="">
                    Select
                  </option>
                  {SORT_OPTIONS.map((sort) => (
                    <option key={sort.id} value={sort.value}>
                      {sort.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="h-px border border-gray-100"></div>
              <div className="flex flex-col gap-2">
                <div className="font-bold">Category</div>
                <div className="flex flex-col gap-2">
                  {categories?.map((cat) => (
                    <label
                      key={cat?._id}
                      className="flex cursor-pointer gap-1 break-all"
                    >
                      <input
                        {...register("categoryId")}
                        type="radio"
                        value={cat?._id}
                        className="accent-violet-600 cursor-pointer"
                      ></input>
                      {cat?.categoryName}
                    </label>
                  ))}
                </div>
              </div>
              <div className="h-px border border-gray-100"></div>
              <div className="flex flex-col gap-2">
                <div className="font-bold">Price Range</div>
                <input
                  {...register("price_min", {
                    min: {
                      value: 0,
                      message: "Price cannot be negative",
                    },
                  })}
                  className="w-full p-1 rounded-lg border border-gray-100 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  onWheel={(e) => e.target.blur()}
                  type="number"
                  placeholder="Min &#8377;"
                ></input>
                {errors.price_min && (
                  <p className="text-red-500 text-sm">
                    {errors.price_min.message}
                  </p>
                )}
                <input
                  {...register("price_max", {
                    min: {
                      value: 0,
                      message: "Price cannot be negative",
                    },
                  })}
                  className="w-full p-1 border rounded-lg border-gray-100 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  onWheel={(e) => e.target.blur()}
                  type="number"
                  placeholder="Max &#8377;"
                ></input>
                {errors.price_max && (
                  <p className="text-red-500 text-sm">
                    {errors.price_max.message}
                  </p>
                )}
              </div>
              <button className="w-full cursor-pointer px-2 py-2 bg-violet-700 active:scale-95 font-semibold hover:bg-violet-800 text-white transition ease-in duration-100 rounded-lg">
                Apply
              </button>
            </div>
          ) : (
            <div>No Categories Found</div>
          )
        ) : (
          <ProductFilterSkeleton />
        )}
      </div>
    </form>
  );
};
