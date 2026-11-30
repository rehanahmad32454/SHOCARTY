import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetCategoryForm } from "../../../../slices/categorySlice";
import { AddEditCategory } from "../AddCategory/AddEditCategory";
import { useParams } from "react-router-dom";
import { getCategory } from "../../../../services/operations/categoryApi";
import { EditCategorySkeleton } from "../../../common/skeletons/EditCategorySkeleton";

export const EditCategory = () => {
  const { category, categoryLoading } = useSelector((state) => state.category);
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(resetCategoryForm());
  }, [dispatch]);

  useEffect(() => {
    if (categoryId) dispatch(getCategory(categoryId));
  }, [dispatch, categoryId]);

  return (
    <div className="mx-auto flex flex-col gap-y-2 p-4 overflow-x-hidden">
      {!category && categoryLoading ? (
        <EditCategorySkeleton />
      ) : category ? (
        <div className="flex flex-col gap-2">
          <div className="w-full flex justify-center">
            <AddEditCategory />
          </div>
        </div>
      ) : (
        <div className="font-bold text-2xl text-center">Category not Found</div>
      )}
    </div>
  );
};
