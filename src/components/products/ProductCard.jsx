import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { addToCart } from "../../services/operations/cartApi";
import { useDispatch } from "react-redux";
import { setCart } from "../../slices/cartSlice";

export const ProductCard = ({
  _id: productId,
  productName,
  productDescription,
  productPrice,
  productThumbnail,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  async function AddtoCart(productId) {
    try {
      if (!user) {
        navigate("/login");
        return;
      }
      setLoading(true);
      const res = await addToCart(productId);
      dispatch(setCart(res?.data?.data?.cart));
    } catch (error) {
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="w-full bg-white cursor-pointer hover:shadow-xl transition duration-200 flex flex-col gap-y-2 justify-between rounded-lg border border-gray-200">
      <Link
        className="h-52 p-2 flex items-center shrink-0 rounded-lg bg-white"
        to={`/product/${productId}`}
      >
        <img
          className="w-full h-full shrink-0 hover:scale-105 transition ease-in duration-200 rounded-lg object-contain"
          src={productThumbnail}
          alt={productName}
        ></img>
      </Link>
      <div className="flex flex-col justify-between p-2">
        <Link className="font-semibold truncate" to={`/product/${productId}`}>
          {productName}
        </Link>
        <Link className="text-gray-500 truncate" to={`/product/${productId}`}>
          {productDescription}
        </Link>
        <div className="flex items-center font-bold text-lg">
          &#8377;{Number(productPrice || 0).toLocaleString("en-IN")}
        </div>
        <button
          disabled={loading}
          className="w-full active:scale-95 text-white cursor-pointer px-2 py-1 rounded-lg font-semibold transition duration-200 bg-violet-700 hover:bg-violet-800"
          onClick={() => {
            AddtoCart(productId);
          }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};
