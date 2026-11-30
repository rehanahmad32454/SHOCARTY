import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  getCartDetails,
} from "../../../../services/operations/cartApi";
import { CartItems } from "./CartItems";
import {
  resetCart,
  setCartLoading,
} from "../../../../slices/cartSlice";
import { Link } from "react-router-dom";
import { OrderSummary } from "../../../common/OrderSummary";
import { FiTrash2 } from "react-icons/fi";
import { CartSkeleton } from "../../../common/skeletons/CartSkeleton";

export const Cart = () => {
  const dispatch = useDispatch();

  const { cartLoading, cart } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(resetCart());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getCartDetails());
  }, [dispatch]);

  async function EmptyCart() {
    try {
      dispatch(setCartLoading(true));
      await clearCart();
      dispatch(resetCart());
    } catch (error) {
    } finally {
      dispatch(setCartLoading(false));
    }
  }

  return (
    <div className="w-full p-4">
      <div className=" mx-auto max-w-7xl rounded-xl">
        {!cartLoading ? (
          cart?.cartItems?.length > 0 ? (
            <div className="w-full md:flex-row flex-col flex rounded-lg gap-4">
              <div className="bg-white flex-1 border border-gray-200 p-2 rounded-lg">
                <div className="flex justify-between min-[400px]:flex-row flex-col sm:items-center items-start">
                  <div className="text-2xl font-semibold">My Cart</div>
                  <div className="flex min-[400px]:gap-1 justify-between w-full min-[400px]:w-fit">
                    <div className="flex items-center rounded-full font-bold text-gray-900">
                      {cart?.totalItems} items
                    </div>
                    <div
                      className="p-2 flex text-sm sm:justify-between justify-start items-center"
                      onClick={() => EmptyCart()}
                    >
                      <button className="flex cursor-pointer h-fit rounded-full active:scale-95 transition ease-in duration-200 items-center px-2 py-1 border-2 border-red-600 hover:bg-red-50 gap-1 text-red-600">
                        <FiTrash2 />
                        Empty Cart
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 flex-col lg:flex-row">
                  <div className="flex flex-1 flex-col gap-y-2">
                    <div className="h-px border border-gray-100"></div>
                    {cart?.cartItems?.map((item) => (
                      <CartItems key={item._id} {...item} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col bg-white rounded-lg gap-y-2 border border-gray-200 p-4 h-fit sticky top-16">
                <OrderSummary totalPrice={cart?.totalPrice} />
                <Link
                  to={"/checkout"}
                  className="sm:text-base font-semibold active:scale-95 rounded-lg text-white ease-in duration-200 bg-violet-700 hover:bg-violet-800 text-sm p-2 text-center"
                >
                  Proceed to Checkout
                </Link>
              </div>
            </div>
          ) : (
            <div className="font-bold text-2xl text-center">
              Items not available in cart
            </div>
          )
        ) : (
          <CartSkeleton />
        )}
      </div>
    </div>
  );
};
