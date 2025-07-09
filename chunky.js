/*
  Given an array and a size, chunk the array into sub-arrays,
  and return an array with each sub-array as its elements.
  The length of each sub-array is denoted by the size argument.
  If the array cannot be split evenly, the last sub-array will
  contain the remaining elements.
*/
const chunk = (arr, size) => {
  const chunkedArray = [];
  let index = 0;

  while (index < arr.length) {
    chunkedArray.push(arr.slice(index, index + size));
    index += size;
  }

  return chunkedArray;
};