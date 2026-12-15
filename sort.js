export const mergeSort = (arr) => {
  let result = [];
  if (arr.length <= 1) return arr;
  let index = Math.floor(arr.length / 2);
  let leftSide = arr.slice(0, index);
  let rightSide = arr.slice(index);
  let sortedLeft = mergeSort(leftSide);
  let sortedRight = mergeSort(rightSide);
  let i = 0;
  let j = 0;
  for (; i < sortedLeft.length && j < sortedRight.length; ) {
    if (sortedLeft[i] > sortedRight[j]) {
      result.push(sortedRight[j]);

      j++;
    } else {
      result.push(sortedLeft[i]);
      i++;
    }
  }
  result.push(...sortedLeft.slice(i));
  result.push(...sortedRight.slice(j));
  return result;
};
console.log();
