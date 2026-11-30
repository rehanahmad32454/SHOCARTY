import React, { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { updateCartItem } from "../../../../services/operations/cartApi";
import { Loader } from "../../../common/Loader";
import { setCart } from "../../../../slices/cartSlice";
import { FiTrash2 } from "react-icons/fi";

export const CartItems = ({
  _id: itemId,
  productName,
  thumbnail,
  priceAtAdd,
  quantity,
}) => {
  const [cartItemId, setCartItemId] = useState(null);
  const dispatch = useDispatch();
  async function updateCartItems(itemId, action, quantity) {
    try {
      if (action !== "remove") {
        setCartItemId(itemId);
      }
      const res = await updateCartItem(itemId, quantity);
      dispatch(setCart(res?.data?.data?.cart));
      if (action !== "remove") {
        setCartItemId(null);
      }
    } catch (error) {
    } finally {
      setCartItemId(null);
    }
  }
  return (
    <div className="w-full rounded-lg">
      <div className="flex min-[500px]:flex-row flex-col p-2 rounded-lg justify-between border border-gray-200">
        <div className="flex flex-1 min-[500px]:flex-row flex-col gap-2 p-2 rounded-lg">
          <div className="flex items-center justify-center border bg-white border-gray-200 shrink-0 p-2 h-30 min-[500px]:w-30 w-full rounded-lg">
            <img
              loading="lazy"
              className="cursor-pointer hover:scale-105 transition ease-in duration-300 max-h-full max-w-full rounded-lg object-contain"
              src={thumbnail}
              alt={thumbnail}
            ></img>
          </div>
          <div className="flex flex-col gap-2 p-2">
            <div className="break-all max-w-80 font-bold">
              {productName?.length > 25
                ? `${productName?.slice(0, 25)}...`
                : productName}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center font-bold text-lg text-violet-900">
                &#8377;{Number(priceAtAdd || 0).toLocaleString("en-IN")}
              </div>
              <div className="flex gap-2 items-center shrink-0">
                <button
                  disabled={itemId === cartItemId}
                  className="p-2 cursor-pointer rounded-lg bg-white border hover:bg-gray-50 border-gray-200 active:scale-90"
                  onClick={() => {
                    updateCartItems(itemId, "", quantity - 1);
                  }}
                >
                  <FaMinus size={10} />
                </button>
                <div className="w-6 text-center">
                  {itemId === cartItemId ? <Loader /> : quantity}
                </div>
                <button
                  disabled={itemId === cartItemId}
                  className="p-2 cursor-pointer rounded-lg bg-white border hover:bg-gray-50 border-gray-200 active:scale-90"
                  onClick={() => {
                    updateCartItems(itemId, "", quantity + 1);
                  }}
                >
                  <FaPlus size={10} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="p-2 flex text-sm sm:justify-between justify-start items-center">
          <button
            className="flex cursor-pointer h-fit rounded-full active:scale-95 transition ease-in duration-200 items-center px-2 py-1 border-2 border-red-600 hover:bg-red-50 gap-1 text-red-600"
            onClick={() => updateCartItems(itemId, "remove", (quantity = 0))}
          >
            <FiTrash2 />
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};
