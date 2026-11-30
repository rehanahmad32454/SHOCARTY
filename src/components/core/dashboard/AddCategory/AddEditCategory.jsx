import React, { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  addCategory,
  updateCategory,
} from "../../../../services/operations/categoryApi";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { IoArrowBack } from "react-icons/io5";

export const AddEditCategory = () => {
  const {
    register,
    setValue,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      categoryName: "",
      categoryImage: null,
      description: "",
    },
  });
  const { categoryId } = useParams();
  const categoryImageRef = useRef("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState("");
  const [categoryImagePreview, setCategoryImagePreview] = useState(null);
  const { category, editCategory, categoryLoading } = useSelector(
    (state) => state.category,
  );

  useEffect(() => {
    register("categoryImage", {
      validate: (value) => {
        if (!value) return "Please add category image";
        if (typeof value == "string") return true;
        if (value instanceof File) return true;
      },
    });
  }, [register]);

  const CategoryImage = watch("categoryImage");

  useEffect(() => {
    if (typeof CategoryImage === "string") {
      setCategoryImagePreview({
        id: CategoryImage,
        url: CategoryImage,
      });
    } else if (CategoryImage instanceof File) {
      const url = URL.createObjectURL(CategoryImage);
      setCategoryImagePreview({
        id: CategoryImage.name,
        url,
        file: CategoryImage,
      });
      return () => URL.revokeObjectURL(url);
    } else {
      setCategoryImagePreview(null);
    }
  }, [CategoryImage]);

  const addCategoryImage = (file) => {
    const supportedTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (supportedTypes.includes(file.type)) {
      setValue("categoryImage", file, {
        shouldValidate: true,
        shouldDirty: true,
      });
    } else {
      toast.error("Unsupported file type");
    }
    setSubmitError((prev) => ({
      ...prev,
      categoryImage: "",
    }));
  };

  const removeCategoryImage = (f) => {
    if (typeof f === "string") {
    } else {
      if (f.file) {
        URL.revokeObjectURL(f.url);
      }
    }
    setValue("categoryImage", null, {
      shouldValidate: true,
      shouldDirty: true,
    });
    setSubmitError((prev) => ({
      ...prev,
      categoryImage: "",
    }));
  };

  useEffect(() => {
    if (editCategory) {
      setValue("categoryName", category?.categoryName);
      setValue("description", category?.description);
      setValue("categoryImage", category?.categoryImage);
    } else reset();
  }, [setValue, editCategory]);

  function onSubmit(data) {
    setSubmitError(null);
    const formData = new FormData();
    if (!data.categoryImage) {
      setSubmitError((prev) => ({
        ...prev,
        categoryImage: "Please add category image",
      }));
      return;
    }
    formData.append("categoryName", data.categoryName);
    if (data.categoryImage instanceof File)
      formData.append("categoryImage", data.categoryImage);
    formData.append("description", data.description);
    if (editCategory) {
      formData.append("categoryId", categoryId);
      dispatch(updateCategory(formData, navigate));
    } else {
      dispatch(addCategory(formData, navigate));
    }
    if (categoryImagePreview) {
      if (categoryImagePreview.file) {
        URL.revokeObjectURL(categoryImagePreview.url);
      }
    }
  }

  return (
    <div className="w-md flex flex-col gap-2">
      <div className="flex gap-2 items-center">
        <button
          className="rounded-lg border hover:border-gray-100 transition ease-in duration-100 border-gray-200 flex items-center justify-center w-10 h-10 bg-gray-200 text-black active:scale-95 cursor-pointer"
          onClick={() => navigate(-1)}
        >
          <IoArrowBack size={20} />
        </button>
        <div className="text-2xl font-semibold">
          {editCategory ? "EDIT CATEGORY" : "ADD CATEGORY"}
        </div>
      </div>
      <form
        className="bg-white border border-gray-200 rounded-xl flex flex-col gap-y-4 p-4"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className="flex flex-col gap-y-2">
          <label>Category name</label>
          <input
            className="p-2 border border-gray-200 rounded-md w-full"
            type="text"
            placeholder="Enter category name"
            {...register("categoryName", {
              required: "Category name is required",
              validate: (value) =>
                value.trim() !== "" || "Category name cannot be empty",
            })}
          ></input>
          {errors.categoryName && (
            <span className="text-sm text-red-500">
              Category name is required
            </span>
          )}
        </div>
        {!categoryImagePreview ? (
          <div className="flex flex-col gap-y-2 justify-between">
            <label>Category Image</label>
            <div
              onDrop={(e) => {
                e.preventDefault();
                addCategoryImage(e.dataTransfer.files?.[0]);
              }}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => categoryImageRef.current.click()}
              className="w-full h-64 flex flex-col items-center justify-center p-4 border border-dashed border-gray-300 rounded-md cursor-pointer hover:border-blue-400"
            >
              <p className="text-gray-500">
                Drag & drop files here or click to upload
              </p>
              <p className="text-gray-400">Supported: JPG, PNG,</p>
            </div>
            <input
              ref={categoryImageRef}
              type="file"
              id="categoryImage"
              accept="image/jpeg,image/jpg,img/png"
              className="hidden"
              onChange={(e) => {
                addCategoryImage(e.target.files?.[0]);
                e.target.value = "";
              }}
            ></input>
            {submitError?.categoryImage && (
              <span className="text-sm text-red-500">
                {submitError?.categoryImage}
              </span>
            )}
            {errors.categoryImage && (
              <span className="text-sm text-red-500">
                {errors.categoryImage.message}
              </span>
            )}
          </div>
        ) : (
          <label>Category Image</label>
        )}
        {categoryImagePreview && (
          <div className="w-full h-64 flex flex-col items-center gap-y-1 border border-gray-300 rounded-md">
            <div className="w-full h-full overflow-hidden">
              <img
                loading="lazy"
                className="h-full w-full object-contain"
                src={categoryImagePreview.url}
              ></img>
            </div>
            <div
              className="cursor-pointer text-blue-400 hover:underline"
              onClick={() => removeCategoryImage(categoryImagePreview)}
            >
              Cancel
            </div>
          </div>
        )}
        <div className="flex flex-col gap-y-2">
          <label>Category description</label>
          <textarea
            className="p-2 border border-gray-200 rounded-md w-full min-h-32"
            type="text"
            placeholder="Enter category description"
            {...register("description", {
              required: "Category description is required",
              validate: (value) =>
                value.trim() !== "" || "Category description cannot be empty",
            })}
          ></textarea>
          {errors.description && (
            <span className="text-sm text-red-500">
              Category description is required
            </span>
          )}
        </div>
        <button
          className={`text-base ease-in duration-200 w-full text-white font-semibold rounded-lg px-1 py-2 ${categoryLoading ? "bg-gray-400 cursor-not-allowed" : "active:scale-95 bg-violet-700 hover:bg-violet-800 hover:cursor-pointer"}`}
          disabled={categoryLoading}
        >
          {categoryLoading
            ? editCategory
              ? "Updating..."
              : "Adding..."
            : editCategory
              ? "Update Category"
              : "Add Category"}
        </button>
      </form>
    </div>
  );
};
