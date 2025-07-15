/**
 * @file This file contains JavaScript functions demonstrating currying.
 * Currying is a technique of transforming a function that takes multiple arguments
 * into a sequence of functions, each taking a single argument.
 */

/**
 * Curried function to multiply two numbers.
 *
 * @param {number} a The first number.
 * @returns {function(number): number} A function that takes the second number and returns the product.
 */
const mult2 = (a) => (b) => {
  // Return the product of 'a' and 'b'
  return a * b;
};

/**
 * Curried function to add three numbers.
 *
 * @param {number} a The first number.
 * @returns {function(number): function(number): number} A function that takes the second number,
 * which in turn returns a function that takes the third number and returns the sum.
 */
const add3 = (a) => (b) => (c) => {
  // Return the sum of 'a', 'b', and 'c'
  return a + b + c;
};

/**
 * Curried function to subtract four numbers in the given order:
 * first number minus second number, minus third number, minus fourth number.
 *
 * @param {number} a The first number.
 * @returns {function(number): function(number): function(number): number} A sequence of functions,
 * each taking one argument, ultimately returning the final difference.
 */
const sub4 = (a) => (b) => (c) => (d) => {
  // Return the result of a - b - c - d
  return a - b - c - d;
};