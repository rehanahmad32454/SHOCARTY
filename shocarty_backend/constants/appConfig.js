export const APP_CONFIG = Object.freeze({
  EMAIL_REGEX: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  CONTACT_NUMBER_REGEX: /^\+[1-9]{1}[0-9]{7,14}$/,
  ESCAPED_SEARCH_REGEX: /[.*+?^${}()|[\]\\]/g,
  DEFAULT_PAGE: 1,
  CATEGORY_LIMIT: 6,
  DEFAULT_LIMIT: 20,
  CATEGORY_PRODUCT_LIMIT: 4,
  ROLE: { ADMIN: "Admin", CUSTOMER: "Customer" },
  ORDERSTATUS: {
    PENDING: "Pending",
    PLACED: "Placed",
    PAID: "Paid",
    FAILED: "Failed",
    CANCELLED: "Cancelled",
    DELIVERED: "Delivered",
  },
  PAYEMENTSTAUS: { COD: "Cod", ONLINE: "Online" },
});
