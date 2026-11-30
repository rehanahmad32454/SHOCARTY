import React from "react";

export const DashboardHeader = ({
  title,
  description,
  icon: Icon,
  IconColor,
  IconBgColor,
}) => {
  return (
    <div className="bg-white border border-gray-200 flex items-center p-4 gap-4 rounded-lg">
      <div className={`p-4 rounded-lg ${IconBgColor}`}>
        <Icon className={`${IconColor}`} size={24} />
      </div>
      <div className="flex flex-col justify-center">
        <div className="text-xl font-bold">{title}</div>
        <div className="text-sm text-gray-400">{description}</div>
      </div>
    </div>
  );
};