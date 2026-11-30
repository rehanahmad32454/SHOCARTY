import React, { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import { ConfirmationModal } from "../../../common/ConfirmationModal";
import { deleteProduct } from "../../../../services/operations/productApi";

export const ProductCard = ({
  _id: productId,
  productName,
  productDescription,
  productThumbnail,
  productPrice,
  setRefresh,
}) => {
  const [Loading, setLoading] = useState(false);
  const [confirmationModal, setConfirmationModal] = useState(null);
  const [readMore, setReadMore] = useState(false);

  async function delProduct(productId) {
    try {
      setLoading(true);
      await deleteProduct(productId);
      setRefresh((prev) => prev + 1);
    } catch (error) {
    } finally {
      setLoading(false);
      setConfirmationModal(null);
    }
  }
  let description = readMore
    ? productDescription
    : productDescription.slice(0, 150);
  return (
    <div className="w-full flex md:flex-row justify-between gap-x-2 flex-col bg-white p-2 rounded-lg border border-gray-200 gap-y-2">
      <div className="flex gap-4 items-center sm:flex-row flex-col">
        <div className="w-full p-2 sm:w-32 h-32 bg-white border border-gray-200 flex shrink-0 justify-center items-center rounded-lg">
          <img
            loading="lazy"
            className="max-h-full max-w-full cursor-pointer rounded-lg transition duration-300 hover:scale-105"
            src={productThumbnail}
            alt={productName}
          />
        </div>
        <div className="break-all flex flex-col gap-y-2 lg:max-w-96 w-full">
          <div className="break-all text-xl font-bold">{productName}</div>
          <div>
            {readMore ? description : productDescription.slice(0, 150)}
            {productDescription.length > 150 && (
              <span
                className="cursor-pointer text-violet-700 hover:text-violet-800 transition-colors"
                onClick={() => setReadMore(!readMore)}
              >
                {`${readMore ? `show less` : `...read more`}`}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex w-full items-center justify-between md:justify-start md:w-fit flex-row md:flex-col gap-2">
        <div className="flex items-center font-bold text-lg">
          &#8377;{Number(productPrice || 0).toLocaleString("en-IN")}
        </div>
        <div className="flex gap-2 justify-center">
          <Link
            className="p-2 bg-violet-100 ease-in duration-100 hover:bg-violet-200 rounded-lg"
            to={`/dashboard/editproduct/${productId}`}
          >
            <MdEdit
              className="text-violet-700 cursor-pointer active:scale-90 ease-in duration-100"
              size={26}
            />
          </Link>
          <button
            className="p-2 rounded-lg bg-red-100 hover:bg-red-200 cursor-pointer"
            onClick={() => {
              setConfirmationModal({
                text1: "Do you want to delete this product ?",
                text2: "All the data related to this product will be deleted",
                btn1Text: "Delete",
                loadingText: "Processing...",
                btn2Text: "Cancel",
                btn1Handler: () => delProduct(productId),
                btn2Handler: () => setConfirmationModal(null),
              });
            }}
          >
            <MdDelete
              className="text-red-400 active:scale-90 ease-in duration-100"
              size={26}
            />
          </button>
        </div>
      </div>
      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} Loading={Loading} />
      )}
    </div>
  );
};
