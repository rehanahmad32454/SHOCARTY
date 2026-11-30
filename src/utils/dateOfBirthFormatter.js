export const dateOfBirthFormatter = (date) => {
  if (!date) return "";
  let [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
};
