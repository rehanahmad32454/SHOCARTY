import React from "react";
import { ProductFilterForm } from "./ProductFilterForm";
export const ProductSidebar = () => {
  return (
    <div className="sm:flex hidden w-64 max-h-screen h-fit bg-white rounded-lg overflow-y-scroll hide-scrollbar border border-gray-200 p-2">
      <ProductFilterForm />
    </div>
  );
};
