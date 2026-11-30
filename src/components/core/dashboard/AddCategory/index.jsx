import React, { useEffect } from "react";
import { AddEditCategory } from "./AddEditCategory";
import { resetCategoryForm } from "../../../../slices/categorySlice";
import { useDispatch } from "react-redux";

export const AddCategory = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(resetCategoryForm());
  }, [dispatch]);

  return (
    <div className="mx-auto flex flex-col gap-y-2 p-4 overflow-x-hidden">
      <div className="w-full flex justify-center">
        <AddEditCategory />
      </div>
    </div>
  );
};
