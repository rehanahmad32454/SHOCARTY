import React from "react";

export const StatusDot = ({
  status,
  backGroundCol1,
  backGroundCol2,
  textColor,
}) => {
  return (
    <div
      className={`h-fit w-fit px-2 py-1 rounded-md flex items-center gap-1 ${backGroundCol2}`}
    >
      <div className={`w-2 h-2 rounded-full ${backGroundCol1}`}></div>
      <div className={`${textColor} font-semibold`}>{status}</div>
    </div>
  );
};
