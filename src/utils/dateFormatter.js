export const dateFormatter = (date) => {
  if (!date) return "";
  let updatedDate = new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return updatedDate;
};
