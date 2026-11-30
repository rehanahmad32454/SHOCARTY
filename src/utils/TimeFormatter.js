export const TimeFormatter = (date) => {
  if (!date) return "";
  let updatedTime = new Date(date).toLocaleString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return updatedTime;
};
