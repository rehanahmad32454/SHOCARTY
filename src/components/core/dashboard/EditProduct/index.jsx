import React, { useEffect, useState } from "react";
import AddEditProduct from "../AddProduct/AddEditProduct";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getProduct } from "../../../../services/operations/productApi";
import { resetProductForm } from "../../../../slices/productSlice";
import { EditProductSkeleton } from "../../../common/skeletons/EditProductSkeleton";

export const EditProduct = () => {
  const { productId } = useParams();
  const { product, editMode, productLoading } = useSelector(
    (state) => state.product,
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(resetProductForm());
  }, [dispatch]);

  useEffect(() => {
    try {
      dispatch(getProduct(productId));
    } catch (error) {}
  }, [dispatch, productId]);

  return (
    <div className="w-full mx-auto">
      {productLoading && !product ? (
        <EditProductSkeleton />
      ) : product ? (
        <div>
          <div className="min-h-screen w-full flex justify-center">
            <AddEditProduct />
          </div>
        </div>
      ) : (
        <div className="font-bold text-2xl text-center">Product not Found</div>
      )}
    </div>
  );
};
