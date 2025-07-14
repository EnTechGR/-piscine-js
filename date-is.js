/**
 * Checks if a given value is a valid Date object.
 * @param {Date} date The date to validate.
 * @returns {boolean} Returns false if the Date is invalid, otherwise true.
 */
const isValid = (date) => {
  // An invalid date's time is NaN.
  // getTime() on an invalid date returns NaN, and NaN is the only
  // value in JavaScript that is not equal to itself.
  return date instanceof Date && !isNaN(date);
};

/**
 * Checks if the first date is after the second date.
 * @param {Date} date1 The date to check.
 * @param {Date} date2 The date to compare against.
 * @returns {boolean} Returns true if the first date is after the second date.
 */
const isAfter = (date1, date2) => {
  // Compare the timestamps of the two dates.
  return date1.getTime() > date2.getTime();
};

/**
 * Checks if the first date is before the second date.
 * @param {Date} date1 The date to check.
 * @param {Date} date2 The date to compare against.
 * @returns {boolean} Returns true if the first date is before the second date.
 */
const isBefore = (date1, date2) => {
  // Compare the timestamps of the two dates.
  return date1.getTime() < date2.getTime();
};

/**
 * Checks if a date is in the future.
 * The date must be valid and after the current date.
 * @param {Date} date The date to check.
 * @returns {boolean} Returns true if the date is in the future.
 */
const isFuture = (date) => {
  // Check for validity and if it's after the current time.
  return isValid(date) && isAfter(date, new Date());
};

/**
 * Checks if a date is in the past.
 * The date must be valid and before the current date.
 * @param {Date} date The date to check.
 * @returns {boolean} Returns true if the date is in the past.
 */
const isPast = (date) => {
  // Check for validity and if it's before the current time.
  return isValid(date) && isBefore(date, new Date());
};