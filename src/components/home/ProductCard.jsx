import React from "react";

export const ProductCard = ({
  _id: productId,
  productName,
  productDescription,
  productThumbnail,
  productPrice,
}) => {
  return (
    <div className="bg-white flex justify-center w-75 p-4 border rounded-lg">
      <div className="flex flex-col justify-between gap-y-2">
        <div className="flex justify-center items-center w-full h-52 bg-gray-100">
          <img
            className="max-w-full max-h-full object-contain"
            loading="lazy"
            src={productThumbnail}
            alt={productName}
          ></img>
        </div>
        <div className="text-lg font-semibold">
          {productName.length > 30
            ? `${productName.slice(0, 34)}...`
            : productName}
        </div>
        <div className="text-gray-500">
          {productDescription.length > 30
            ? `${productDescription.slice(0, 30)}...`
            : productDescription}
        </div>
        <div className="flex items-center font-bold text-lg">
          &#8377;{Number(productPrice || 0).toLocaleString("en-IN")}
        </div>
        <button className="rounded-lg bg-violet-400 px-2 py-1">
          Add to cart
        </button>
      </div>
    </div>
  );
};
