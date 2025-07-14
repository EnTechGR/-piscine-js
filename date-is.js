/**
 * Checks if a given value can be converted to a valid Date.
 * @param {Date|number|string} date The value to validate.
 * @returns {boolean} Returns false if the value results in an invalid Date, otherwise true.
 */
const isValid = (date) => {
  // An invalid date object's time value is NaN.
  // getTime() on an invalid date returns NaN.
  // This works for Date objects, timestamps, and date strings.
  return !isNaN(new Date(date).getTime());
};

/**
 * Checks if the first date is after the second date.
 * @param {Date|number|string} date1 The date to check.
 * @param {Date|number|string} date2 The date to compare against.
 * @returns {boolean} Returns true if the first date is after the second date.
 */
const isAfter = (date1, date2) => {
  // Create Date objects from the inputs to ensure we are comparing timestamps correctly.
  return new Date(date1).getTime() > new Date(date2).getTime();
};

/**
 * Checks if the first date is before the second date.
 * @param {Date|number|string} date1 The date to check.
 * @param {Date|number|string} date2 The date to compare against.
 * @returns {boolean} Returns true if the first date is before the second date.
 */
const isBefore = (date1, date2) => {
  // Create Date objects from the inputs to ensure we are comparing timestamps correctly.
  return new Date(date1).getTime() < new Date(date2).getTime();
};

/**
 * Checks if a date is in the future.
 * The date must be valid and after the present date.
 * @param {Date|number|string} date The date to check.
 * @returns {boolean} Returns true if the date is in the future.
 */
const isFuture = (date) => {
  // Check for validity and if it's after the current time.
  return isValid(date) && isAfter(date, new Date());
};

/**
 * Checks if a date is in the past.
 * The date must be valid and before the present date.
 * @param {Date|number|string} date The date to check.
 * @returns {boolean} Returns true if the date is in the past.
 */
const isPast = (date) => {
  // Check for validity and if it's before the current time.
  return isValid(date) && isBefore(date, new Date());
};