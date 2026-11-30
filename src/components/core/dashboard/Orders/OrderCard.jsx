import React, { useState } from "react";
import { FaHashtag } from "react-icons/fa6";
import { StatusDot } from "../../../common/StatusDot";
import { statusColors } from "../../../../data/order-status";
import { TimeFormatter } from "../../../../utils/TimeFormatter";
import { dateFormatter } from "../../../../utils/dateFormatter";
import { Link } from "react-router-dom";
import {
  ACCOUNT_TYPE,
  disabledOrderOptions,
  ORDER_STATUS_OPTIONS,
} from "../../../../utils/constants";
import useAuth from "../../../../hooks/useAuth";
import {
  cancelUserOrder,
  updateOrderStatus,
} from "../../../../services/operations/orderApi";
import { ConfirmationModal } from "../../../common/ConfirmationModal";
import { MdOutlineRemoveRedEye } from "react-icons/md";
export const OrderCard = ({
  _id: orderId,
  fullName,
  contactNumber,
  totalPrice,
  orderStatus,
  paymentMethod,
  createdAt,
  items,
  setRefresh,
}) => {
  const { user } = useAuth();
  const [Loading, setLoading] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(null);
  const [updateOrderStatusForm, setOrderStatusForm] = useState({
    orderStatus: orderStatus,
  });

  function changeHandler(e) {
    const { name, type, value, checked } = e.target;
    setOrderStatusForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleOnSubmit(e) {
    e.preventDefault();
    try {
      await updateOrderStatus(orderId, updateOrderStatusForm.orderStatus);
      setRefresh((prev) => prev + 1);
    } catch (error) {}
  }

  async function cancelOrder(orderId) {
    try {
      setLoading(true);
      await cancelUserOrder(orderId);
      setRefresh((prev) => prev + 1);
    } catch (error) {
    } finally {
      setLoading(false);
      setConfirmationModal(null);
    }
  }

  return (
    <div className="w-full flex flex-col gap-y-4 bg-white p-4 rounded-lg border border-gray-200">
      <div className="flex justify-between sm:flex-row flex-col gap-2">
        <div className="flex gap-1 items-center">
          <FaHashtag />
          <span className="break-all text-sm">{orderId}</span>
        </div>
        <StatusDot
          status={orderStatus}
          backGroundCol1={statusColors[orderStatus]?.[0]}
          backGroundCol2={statusColors[orderStatus]?.[1]}
          textColor={statusColors[orderStatus]?.[2]}
        />
      </div>
      <div className="h-px border border-gray-100"></div>
      <div className="flex flex-col gap-y-4 p-2">
        <div className="w-full grid md:grid-cols-3 min-[400px]:grid-cols-2 grid-cols-1 gap-2">
          <div className="flex flex-col gap-1">
            <div className="text-sm text-gray-500">Order date & time</div>
            <div className="font-semibold">{`${dateFormatter(createdAt)}`}</div>
            <div className="text-sm text-gray-500">{`${TimeFormatter(createdAt)}`}</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-sm text-gray-500">Payment method</div>
            <div className="font-semibold">
              {paymentMethod === "Cod" ? "Cash on Delivery" : paymentMethod}
            </div>
          </div>
          <div className="md:visible hidden md:flex flex-col gap-1">
            <div className="text-sm text-gray-500">items</div>
            <div className="font-semibold">{items} items</div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-sm text-gray-500">Customer</div>
            <div className="font-semibold">{fullName}</div>
            <div className="visible md:hidden text-sm text-gray-500">
              {contactNumber}
            </div>
          </div>
          <div className="md:visible hidden md:flex flex-col gap-1">
            <div className="text-sm text-gray-500">Phone number</div>
            <div className="font-semibold">{contactNumber}</div>
          </div>
          <div className="md:flex hidden flex-col gap-1">
            <div className="text-sm text-gray-500">Total Price</div>
            <div className="font-semibold">
              &#8377;{Number(totalPrice || 0).toLocaleString("en-IN")}
            </div>
          </div>
          <div className="md:hidden flex flex-col gap-1">
            <div className="text-sm text-gray-500">Total Price</div>
            <div className="font-semibold">
              &#8377;{Number(totalPrice || 0).toLocaleString("en-IN")}
            </div>
          </div>
          <div className="md:hidden flex flex-col gap-1">
            <div className="text-sm text-gray-500">items</div>
            <div className="font-semibold">{items} items</div>
          </div>
        </div>
      </div>
      <div className="border border-gray-100"></div>
      <Link
        to={`/order/${orderId}`}
        className="justify-center whitespace-nowrap hover:border-violet-300 text-violet-700 h-fit px-2 py-1 flex gap-x-2 items-center rounded-md border-gray-200 hover:bg-violet-50 border transition ease-in duration-200"
      >
        <MdOutlineRemoveRedEye size={24} />
        <div>View Details</div>
      </Link>
      {user?.role === ACCOUNT_TYPE.ADMIN && (
        <div className="w-full">
          <div className="p-2 text-sm text-gray-600">Update order status</div>
          <form
            onSubmit={handleOnSubmit}
            className="w-full flex gap-4 flex-wrap"
          >
            <select
              className="flex-1 px-2 py-1 border border-gray-200 rounded-lg"
              name="orderStatus"
              value={updateOrderStatusForm.orderStatus}
              disabled={disabledOrderOptions.includes(orderStatus)}
              onChange={changeHandler}
            >
              <option value="" disabled>
                Select status
              </option>
              {ORDER_STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <button
              disabled={disabledOrderOptions.includes(orderStatus)}
              className={`${disabledOrderOptions.includes(orderStatus) ? "cursor-not-allowed bg-gray-400" : "cursor-pointer bg-violet-700 hover:bg-violet-800 active:scale-95"} text-white font-semibold ease-in duration-200 flex-1 whitespace-nowrap px-2 py-1 rounded-md`}
            >
              update status
            </button>
          </form>
        </div>
      )}
      {user?.role === ACCOUNT_TYPE.CUSTOMER && (
        <div className="w-full flex justify-center items-center">
          <button
            onClick={() => {
              setConfirmationModal({
                text1: "Cancel this order?",
                text2: "This order will be cancelled.",
                btn1Text: "Cancel Order",
                loadingText: "Processing...",
                btn2Text: "Keep Order",
                btn1Handler: () => cancelOrder(orderId),
                btn2Handler: () => setConfirmationModal(null),
              });
            }}
            disabled={disabledOrderOptions.includes(orderStatus)}
            className={`w-full active:scale-95 font-semibold text-white whitespace-nowrap p-2 rounded-lg transition-colors duration-200 ${
              disabledOrderOptions.includes(orderStatus)
                ? "cursor-not-allowed bg-gray-400"
                : "cursor-pointer bg-red-600 hover:bg-red-700"
            }`}
          >
            Cancel
          </button>
        </div>
      )}
      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} Loading={Loading} />
      )}
    </div>
  );
};
