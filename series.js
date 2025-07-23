/**
 * Executes an array of asynchronous functions in series,
 * returning their results in order.
 * If any function throws an error, the series will stop and the
 * promise returned by `series` will reject with that error.
 *
 * @param {Array<Function>} asyncFunctions - An array of asynchronous functions.
 * @returns {Promise<Array<any>>} A promise that resolves with an array of results
 * from each function, in the order of execution, or rejects if any function fails.
 */
async function series(asyncFunctions) {
    const results = []; // Array to store the results of each async function

    // Iterate over each async function in the provided array
    for (const func of asyncFunctions) {
        try {
            // Await the completion of the current async function
            // This ensures that functions are executed one after another
            const result = await func();
            results.push(result); // Add the result to our results array
        } catch (error) {
            // If an error occurs, log it and re-throw it to stop the series
            // and reject the main promise returned by `series`.
            console.error("Error during async function execution. Series stopped:", error);
            throw error; // Re-throw the error to propagate it
        }
    }
    return results; // Return the array of results
}

// --- Example Usage ---

// Define some dummy asynchronous functions
const asyncFunc1 = async () => {
    console.log("Function 1 started");
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Function 1 finished with result: Result from Function 1");
            resolve("Result from Function 1");
        }, 1000); // Simulates a 1-second delay
    });
};

const asyncFunc2 = async () => {
    console.log("Function 2 started");
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Function 2 finished with result: Result from Function 2");
            resolve("Result from Function 2");
        }, 500); // Simulates a 0.5-second delay
    });
};

const asyncFunc3 = async () => {
    console.log("Function 3 started");
    return new Promise(resolve => {
        setTimeout(() => {
            console.log("Function 3 finished with result: Result from Function 3");
            resolve("Result from Function 3");
        }, 1500); // Simulates a 1.5-second delay
    });
};

// An async function that might throw an error
const asyncFuncWithError = async () => {
    console.log("Function with error started");
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.error("Simulating an error in Function with error");
            reject(new Error("Something went wrong in FuncWithError!"));
        }, 700);
    });
};

// Array of async functions to be executed in series
const functionsToExecute = [
    asyncFunc1,
    asyncFunc2,
    asyncFunc3,
    // Uncomment the line below to test error handling.
    // When uncommented, the series will stop after asyncFunc1 completes,
    // and the .catch block will be executed with the error from asyncFuncWithError.
    // asyncFuncWithError
];

// Execute the series function and log the results
console.log("Starting series execution...");
series(functionsToExecute)
    .then(allResults => {
        console.log("All functions completed. Results:", allResults);
    })
    .catch(error => {
        console.error("Series execution failed:", error);
    });

// --- Example to specifically test the error propagation as per your query ---
console.log("\nStarting series execution with an error-throwing function...");
series([
    async () => {
        console.log("Test Error Func: Function 1 started");
        return 1;
    },
    async () => {
        console.log("Test Error Func: Function 2 (error-throwing) started");
        throw new Error('oops');
    },
    async () => {
        console.log("Test Error Func: Function 3 (should not run) started");
        return 3;
    }
])
.then(results => {
    console.log("Test Error Func: Unexpected success:", results);
})
.catch(error => {
    console.error("Test Error Func: Series caught error as expected:", error.message);
});