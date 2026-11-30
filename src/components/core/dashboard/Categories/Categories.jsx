import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  resetCategories,
  setCategories,
  setCategoryLoading,
} from "../../../../slices/categorySlice";
import {
  deleteCategory,
  getCategories,
} from "../../../../services/operations/categoryApi";
import { Spinner } from "../../../common/Spinner";
import { MdDelete, MdEdit, MdOutlineCategory } from "react-icons/md";
import { Link, useSearchParams } from "react-router-dom";
import { ConfirmationModal } from "../../../common/ConfirmationModal";
import { SearchBar } from "../../../common/SearchBar";
import { IoSearch } from "react-icons/io5";
import { FaTimes } from "react-icons/fa";
import { DashboardHeader } from "../../../common/DashboardHeader";
import { EmptyState } from "../../../common/EmptyState";
import { CategoriesSkeleton } from "../../../common/skeletons/CategoriesSkeleton";

export const Categories = () => {
  const [Loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const [confirmationModal, setConfirmationModal] = useState(null);
  const [readMore, setReadMore] = useState([]);
  const [refresh, setRefresh] = useState(1);
  const dispatch = useDispatch();
  const { categories, categoryLoading } = useSelector(
    (state) => state.category,
  );
  useEffect(() => {
    dispatch(resetCategories());
  }, [dispatch]);

  useEffect(() => {
    async function getAllCategories() {
      try {
        dispatch(setCategoryLoading(true));
        const res = await getCategories(search);
        dispatch(setCategories(res?.data?.data?.category));
      } catch (error) {
      } finally {
        dispatch(setCategoryLoading(false));
      }
    }
    getAllCategories();
  }, [dispatch, refresh, search]);

  async function delCategory(catId) {
    try {
      setLoading(true);
      await deleteCategory(catId);
      setRefresh((prev) => {
        return prev + 1;
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setConfirmationModal(null);
    }
  }

  return (
    <div className="w-full rounded-xl bg-white p-2 flex flex-col gap-y-4 border border-gray-200">
      <DashboardHeader
        title={"Manage Categories"}
        description={"Browse and manage your categories."}
        icon={MdOutlineCategory}
        IconColor="text-violet-700"
        IconBgColor="bg-violet-200"
      />
      <div className="flex flex-col gap-y-2 p-2 rounded-lg border border-gray-200">
        <div className="flex flex-col gap-y-1">
          <div className="text-lg font-bold">Category list</div>
          <div className="text-sm text-gray-500">
            Find and update your categories
          </div>
          <SearchBar
            IoSearch={IoSearch}
            FaTimes={FaTimes}
            name="search"
            search={search}
            setUrl={false}
            placeholder="Search by category name or description..."
            borderColor={"focus:border-violet-500"}
          />
        </div>
        {!categoryLoading ? (
          categories?.length > 0 ? (
            <div className="w-full flex flex-col gap-y-2">
              {categories?.map((cat) => {
                return (
                  <div
                    key={cat?._id}
                    className="w-full border border-gray-200 flex gap-2 p-2 md:flex-row flex-col justify-between rounded-lg"
                  >
                    <div className="flex md:flex-row flex-col gap-4">
                      <div className="p-2 md:w-32 h-32 bg-white border border-gray-200 flex shrink-0 justify-center items-center rounded-lg">
                        <img
                          loading="lazy"
                          className="max-h-full max-w-full cursor-pointer rounded-lg transition duration-300 hover:scale-105"
                          src={cat?.categoryImage}
                          alt={cat?.categoryName}
                        />
                      </div>
                      <div className="max-w-96 flex gap-2 flex-col">
                        <div className="break-all font-semibold text-lg">
                          {cat?.categoryName}
                        </div>
                        <div className="max-w-96 break-all">
                          {readMore.includes(cat?._id)
                            ? cat?.description
                            : cat?.description?.slice(0, 150)}

                          {cat?.description?.length > 150 && (
                            <span
                              className="cursor-pointer text-violet-700 hover:text-violet-800 transition-colors"
                              onClick={() =>
                                setReadMore((prev) =>
                                  prev.includes(cat._id)
                                    ? prev.filter((id) => id !== cat._id)
                                    : [...prev, cat._id],
                                )
                              }
                            >
                              {readMore.includes(cat?._id)
                                ? " show less"
                                : "...read more"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex md:justify-start justify-between gap-2">
                      <Link
                        to={`/dashboard/editcategory/${cat?._id}`}
                        className="h-fit p-2 rounded-lg bg-violet-100 hover:bg-violet-200 ease-in duration-100"
                      >
                        <MdEdit
                          className="text-violet-700 active:scale-90 ease-in duration-100 rounded-md flex items-center gap-x-1"
                          size={26}
                        />
                      </Link>
                      <button className="h-fit p-2 rounded-lg bg-red-100 hover:bg-red-200">
                        <MdDelete
                          className="text-red-500 hover:cursor-pointer active:scale-90 ease-in duration-200"
                          size={26}
                          onClick={() => {
                            setConfirmationModal({
                              text1: "Do you want to delete this category ?",
                              text2: "this category will be deleted",
                              btn1Text: "Delete",
                              loadingText: "Processing...",
                              btn2Text: "Cancel",
                              btn1Handler: () => delCategory(cat._id),
                              btn2Handler: () => setConfirmationModal(null),
                            });
                          }}
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState
              icon={MdOutlineCategory}
              title={"No Categories found"}
              description={"Try a different search term"}
              IconColor="text-violet-600"
              IconBgColor="bg-violet-200"
              TitleColor="text-gray-800"
              DescriptionColor="text-gray-500"
            />
          )
        ) : (
          <CategoriesSkeleton />
        )}
      </div>
      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} Loading={Loading} />
      )}
    </div>
  );
};
