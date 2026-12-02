import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getOrder } from "../../../../services/operations/orderApi";
import { resetOrder } from "../../../../slices/orderSlice";
import { FaHashtag } from "react-icons/fa6";
import { StatusDot } from "../../../common/StatusDot";
import { statusColors } from "../../../../data/order-status";
import { dateFormatter } from "../../../../utils/dateFormatter";
import { OrderSummary } from "../../../common/OrderSummary";
import { IoArrowBack } from "react-icons/io5";
import { OrderDetailsSkeleton } from "../../../common/skeletons/OrderDetailsSkeleton";

export const OrderDetails = () => {
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { orderLoading, order } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(resetOrder());
  }, [dispatch]);

  useEffect(() => {
    dispatch(getOrder(orderId));
  }, [dispatch]);

  return (
    <div className="w-full p-4">
      <div className="max-w-7xl rounded-xl mx-auto bg-white">
        {orderLoading ? (
          <OrderDetailsSkeleton />
        ) : order ? (
          <div className="rounded-lg flex flex-col gap-y-2 p-4">
            <div className="flex gap-2">
              <div className="flex flex-col gap-2">
                <div className="flex gap-4 items-center">
                  <button
                    className="rounded-lg border hover:border-gray-100 transition ease-in duration-100 border-gray-200 flex items-center justify-center w-10 h-10 bg-gray-200 text-black active:scale-95 cursor-pointer"
                    onClick={() => navigate(-1)}
                  >
                    <IoArrowBack size={20} />
                  </button>
                  <div className="text-2xl font-semibold">Order Details</div>
                </div>
                <div className="text-sm">
                  <div className="flex sm:flex-row flex-col gap-1 sm:items-center items-start text-gray-500">
                    <div className="flex items-center gap-1">
                      <FaHashtag className="text-black" />
                      <span className="break-all flex gap-1 items-center">
                        {orderId}
                        <span className="sm:block hidden">-</span>
                      </span>
                    </div>
                    {`${dateFormatter(order?.createdAt)}`}
                  </div>
                </div>
              </div>
            </div>
            <div className="h-px border border-gray-200"></div>
            <div className="p-2 flex gap-2 sm:flex-row flex-col">
              <div className="flex flex-1 flex-col gap-1">
                <div className="text-gray-500 text-sm">Customer</div>
                <div className="break-all font-semibold">{order?.fullName}</div>
                <div className="text-gray-500 text-sm">
                  {order?.contactNumber}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="text-gray-500 text-sm">Payment information</div>
                <div className="font-semibold">
                  {order?.paymentMethod === "Online"
                    ? "Online"
                    : "Cash on delivery"}
                </div>
                <div className="text-gray-500 text-sm">
                  Order Status: {order?.orderStatus}
                </div>
              </div>
            </div>
            <div className="h-px border border-gray-200"></div>
            <div className="p-2 flex gap-2 sm:flex-row flex-col">
              <div className="flex flex-1 flex-col gap-1">
                <div className="text-gray-500 text-sm">Delivery address</div>
                <div className="font-semibold">{`${order?.city}`}</div>
                <div className="text-gray-500 text-sm break-all">{`${order?.address}, ${order?.city}, ${order?.state}, ${order?.zipCode}`}</div>
                <div className="text-gray-500 text-sm">{order?.country}</div>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="text-gray-500 text-sm">Order status</div>
                <StatusDot
                  status={order?.orderStatus}
                  backGroundCol1={statusColors[order?.orderStatus]?.[0]}
                  backGroundCol2={statusColors[order?.orderStatus]?.[1]}
                  textColor={statusColors[order?.orderStatus]?.[2]}
                />
              </div>
            </div>
            <div className="h-px border border-gray-200"></div>
            <div className="w-full flex flex-col gap-2">
              <div className="text-lg font-semibold">Order items</div>
              {order?.orderItems?.map((item) => (
                <div key={item._id} className="flex flex-col gap-2">
                  <div className="w-full flex sm:flex-row flex-col gap-4">
                    <div className="flex justify-center items-center p-2 h-24 sm:w-24 w-full rounded-lg border border-gray-200 bg-white">
                      <img
                        loading="lazy"
                        className="cursor-pointer hover:scale-105 transition ease-in duration-300 max-h-full max-w-full rounded-lg object-contain"
                        src={item?.thumbnail}
                        alt={item?.thumbnail}
                      ></img>
                    </div>
                    <div>
                      <div className="break-all font-semibold text-lg">
                        {item?.productName}
                      </div>
                      <div className="text-gray-500">
                        quantity: {item?.quantity}
                      </div>
                      <div className="flex gap-1 text-gray-500">
                        &#8377;
                        {Number(item?.priceAtPurchase || 0).toLocaleString(
                          "en-IN",
                        )}
                        <span>each</span>
                      </div>
                    </div>
                  </div>
                  <div className="border border-gray-200"></div>
                </div>
              ))}
            </div>
            <div className="p-2">
              <OrderSummary totalPrice={order?.totalPrice} />
            </div>
          </div>
        ) : (
          <>Order not found</>
        )}
      </div>
    </div>
  );
};
