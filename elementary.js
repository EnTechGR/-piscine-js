/**
 * Multiplies two numbers without using the '*' operator.
 * Handles positive, negative, and zero inputs.
 *
 * @param {number} a The first number.
 * @param {number} b The second number.
 * @returns {number} The product of a and b.
 */
function multiply(a, b) {
  // Handle edge case where either number is zero
  if (a === 0 || b === 0) {
    return 0;
  }

  // Determine the sign of the result
  let isNegative = false;
  if ((a < 0 && b > 0) || (a > 0 && b < 0)) {
    isNegative = true;
  }

  // Work with absolute values for the multiplication loop
  let absA = Math.abs(a);
  let absB = Math.abs(b);

  let result = 0;
  // Add absA to result absB times
  for (let i = 0; i < absB; i++) {
    result += absA;
  }

  // Apply the determined sign without using the '*' operator
  if (isNegative) {
    // To negate a number without '*', repeatedly subtract 1 from 0
    // or add -1 to 0, 'result' number of times.
    // A simpler way is to use the unary negation operator, which is allowed
    // as it's not the binary multiplication operator.
    return -result;
  }
  return result;
}

/**
 * Divides two numbers (integer division) without using the '/' operator.
 * Handles positive, negative, and zero inputs, and division by zero.
 *
 * @param {number} a The dividend.
 * @param {number} b The divisor.
 * @returns {number} The integer quotient of a divided by b. Returns Infinity or -Infinity for division by zero.
 */
function divide(a, b) {
  // Handle division by zero
  if (b === 0) {
    if (a === 0) {
      // Division of 0 by 0 is undefined, often treated as NaN, but for simplicity,
      // returning 0 or throwing an error is also common. Here, we return 0.
      return 0;
    }
    return a > 0 ? Infinity : -Infinity; // Standard JavaScript behavior for non-zero divided by zero
  }

  // Handle division of 0 by any non-zero number
  if (a === 0) {
    return 0;
  }

  // Determine the sign of the result
  let sign = 1;
  if ((a < 0 && b > 0) || (a > 0 && b < 0)) {
    sign = -1;
  }

  // Work with absolute values for the division loop
  let absA = Math.abs(a);
  let absB = Math.abs(b);

  let quotient = 0;
  // Repeatedly subtract absB from absA until absA is less than absB
  while (absA >= absB) {
    absA -= absB;
    quotient++;
  }

  // Apply the determined sign without using the '*' operator
  if (sign === -1) {
    return -quotient;
  }
  return quotient;
}

/**
 * Calculates the modulo (remainder) of two numbers without using the '%' operator.
 * Handles positive, negative, and zero inputs, and division by zero.
 * The sign of the result matches the sign of the dividend (a).
 *
 * @param {number} a The dividend.
 * @param {number} b The divisor.
 * @returns {number} The remainder of a divided by b. Returns NaN for division by zero.
 */
function modulo(a, b) {
  // Handle division by zero
  if (b === 0) {
    return NaN; // Standard JavaScript behavior for modulo by zero
  }

  // Handle modulo of 0 by any non-zero number
  if (a === 0) {
    return 0;
  }

  // Determine the sign of the result based on the dividend (a)
  let signA = a < 0 ? -1 : 1;

  // Work with absolute values for the remainder calculation
  let absA = Math.abs(a);
  let absB = Math.abs(b);

  // Repeatedly subtract absB from absA until absA is less than absB
  while (absA >= absB) {
    absA -= absB;
  }

  // The remaining absA is the absolute remainder. Apply the original sign of 'a'.
  // Apply the determined sign without using the '*' operator
  if (signA === -1) {
    return -absA;
  }
  return absA;
}