// adder: accepts an array of numbers, and returns the sum as a number.
// It can also accept an optional initial value.
const adder = (arr, initialValue = 0) => {
    // Use reduce to sum all elements in the array.
    // The initial value for the accumulator (sum) is the provided initialValue, defaulting to 0.
    return arr.reduce((sum, currentNumber) => sum + currentNumber, initialValue);
};

// sumOrMul: accepts an array of numbers and adds or multiplies its elements
// depending on whether the element is odd or even. Even = multiply. Odd = add.
// It can also accept an optional initial value.
const sumOrMul = (arr, initialValue = 0) => {
    // Use reduce to iterate through the array.
    // The accumulator starts with the provided initialValue.
    return arr.reduce((accumulator, currentNumber) => {
        if (currentNumber % 2 === 0) {
            // If the current number is even, multiply it with the accumulator.
            return accumulator * currentNumber;
        } else {
            // If the current number is odd, add it to the accumulator.
            return accumulator + currentNumber;
        }
    }, initialValue);
};

// funcExec: accepts an array of functions and executes them using reduce,
// returning the result. Each function may accept an optional argument,
// which should be the initial value for the function's execution.
const funcExec = (functionsArray, initialValue) => {
    // Use reduce to sequentially execute each function in the array.
    // The accumulator (result) starts with the initialValue.
    // Each function in the array will be called with the current accumulator value.
    return functionsArray.reduce((result, func) => func(result), initialValue);
};