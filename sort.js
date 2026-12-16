export const cleanArray = (arr) => {
  return [...new Set(arr.sort((a, b) => a - b))];
};
