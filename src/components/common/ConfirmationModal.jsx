import React from "react";

export const ConfirmationModal = ({ modalData, Loading }) => {
  return (
    <div className="fixed p-4 flex justify-center items-center z-50 inset-0 bg-slate-900/40 backdrop-blur-xs">
      <div className="rounded-lg bg-white flex flex-col gap-y-4 p-4 border border-gray-200">
        <h1 className="text-xl font-bold text-slate-800">
          {modalData?.text1}
        </h1>
        <p className="font-medium text-slate-600">{modalData?.text2}</p>
        <div className="flex gap-x-4">
          <button
            className="cursor-pointer rounded-lg ease-in duration-200 active:scale-95 bg-violet-700 px-3 py-1.5 text-white transition-colors hover:bg-violet-800"
            onClick={modalData?.btn1Handler}
          >
            {!Loading ? modalData?.btn1Text : modalData?.loadingText}
          </button>
          <button
            className="cursor-pointer rounded-lg ease-in duration-200 active:scale-95 border border-gray-200 bg-white px-2 py-1 text-gray-700 transition-colors hover:bg-gray-100"
            onClick={modalData?.btn2Handler}
          >
            {modalData?.btn2Text}
          </button>
        </div>
      </div>
    </div>
  );
};
