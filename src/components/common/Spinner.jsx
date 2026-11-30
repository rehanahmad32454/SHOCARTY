import React from "react";

export const Spinner = () => {
  return (
    <div className="w-full min-h-screen flex flex-col items-center justify-center gap-3">
      <div className="h-10 w-10 rounded-full border-4 border-violet-200 border-t-violet-900 border-r-violet-400 animate-spin" />
      <p className="text-sm font-medium text-violet-900">Loading...</p>
    </div>
  );
};
