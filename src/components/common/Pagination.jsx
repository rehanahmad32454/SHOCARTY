import React from "react";

export const Pagination = ({ page, totalPages, prevPage, nextPage }) => {
  return (
    <div className="flex items-center justify-between">
      <div className="text-sm font-medium text-gray-600">
        Page <span className="text-violet-900 font-semibold">{page}</span> of{" "}
        <span className="text-violet-900 font-semibold">{totalPages}</span>
      </div>
      <div className="flex gap-x-2">
        <button
          disabled={page <= 1}
          onClick={() => prevPage(page)}
          className="px-3 py-1.5 rounded-lg border border-violet-200 bg-violet-50 text-violet-900 font-semibold text-sm cursor-pointer hover:bg-violet-100 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:bg-violet-50"
        >
          Prev
        </button>
        <button
          disabled={page >= totalPages}
          onClick={() => nextPage(page)}
          className="px-3 py-1.5 rounded-lg bg-violet-900 text-white font-semibold text-sm cursor-pointer hover:bg-violet-800 active:scale-95 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:bg-violet-900"
        >
          Next
        </button>
      </div>
    </div>
  );
};