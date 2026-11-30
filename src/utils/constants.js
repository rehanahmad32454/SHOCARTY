export const ACCOUNT_TYPE = {
  ADMIN: "Admin",
  CUSTOMER: "Customer",
};

export const GENDER = ["Male", "Female", "Others"];

export const ORDER_STATUS_OPTIONS = [
  "Paid",
  "Placed",
  "Delivered",
  "Cancelled",
  "Pending",
  "Failed",
];

export const disabledOrderOptions = ORDER_STATUS_OPTIONS.slice(2);