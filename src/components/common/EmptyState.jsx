import React from "react";

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  IconColor,
  IconBgColor,
  TitleColor,
  DescriptionColor,
}) => {
  return (
    <div className="h-full py-12 flex flex-col gap-4 items-center">
      <div className={`p-4 rounded-lg ${IconBgColor}`}>
        <Icon className={`${IconColor}`} size={30} />
      </div>
      <div className={`text-lg font-semibold ${TitleColor}`}>{title}</div>
      <div className={`${DescriptionColor} text-sm`}>{description}</div>
    </div>
  );
};