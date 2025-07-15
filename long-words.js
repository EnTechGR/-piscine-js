// longWords: returns true if every element of the array is a string with at least 5 characters.
const longWords = (arr) => {
    // Use 'every' to check if all elements satisfy the condition.
    // Ensure the element is a string and its length is at least 5.
    return arr.every(element => typeof element === 'string' && element.length >= 5);
};

// oneLongWord: returns true if at least one element of the array is a string with 10 or more characters.
const oneLongWord = (arr) => {
    // Use 'some' to check if at least one element satisfies the condition.
    // Ensure the element is a string and its length is at least 10.
    return arr.some(element => typeof element === 'string' && element.length >= 10);
};

// noLongWords: returns true if there are no elements in the array which is a string with at least 7 characters.
const noLongWords = (arr) => {
    // Use 'every' to check if no element is a string with at least 7 characters.
    // This is equivalent to checking if all elements are either not strings or have a length less than 7.
    return arr.every(element => typeof element !== 'string' || element.length < 7);
};