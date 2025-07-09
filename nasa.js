/**
 * Converts numbers from 1 to N based on divisibility rules.
 * - Divisible by 3: "NA"
 * - Divisible by 5: "SA"
 * - Divisible by 3 and 5: "NASA"
 * - Otherwise: the number itself
 *
 * @param {number} N The upper limit (inclusive) for the number sequence.
 * @returns {string} A space-separated string of the converted numbers.
 */
function nasa(N) {
  let result = []; // Initialize an empty array to store the processed numbers or strings

  // Loop from 1 up to N (inclusive)
  for (let i = 1; i <= N; i++) {
    // Check if the number is divisible by both 3 and 5
    if (i % 3 === 0 && i % 5 === 0) {
      result.push("NASA"); // If true, add "NASA" to the result array
    }
    // Check if the number is divisible by 3 (but not 5, as that's handled above)
    else if (i % 3 === 0) {
      result.push("NA"); // If true, add "NA" to the result array
    }
    // Check if the number is divisible by 5 (but not 3, as that's handled above)
    else if (i % 5 === 0) {
      result.push("SA"); // If true, add "SA" to the result array
    }
    // If none of the above conditions are met, the number is not divisible by 3 or 5
    else {
      result.push(i.toString()); // Convert the number to a string and add it to the result array
    }
  }

  // Join all elements in the result array with a space and return the final string
  return result.join(" ");
}

// --- Example Usage (for testing purposes) ---
// console.log(nasa(15));
// Expected output: "1 2 NA 4 SA NA 7 8 NA SA 11 NA 13 14 NASA"

// console.log(nasa(5));
// Expected output: "1 2 NA 4 SA"

// console.log(nasa(3));
// Expected output: "1 2 NA"