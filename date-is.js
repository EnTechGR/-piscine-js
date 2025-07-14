/**
 * Checks if a given value can be converted into a valid Date.
 * @param {*} date The value to validate.
 * @returns {boolean} Returns true if the value is a valid date.
 */
const isValid = (date) => {
  const d = new Date(date);
  return !isNaN(d.getTime());
};


/**
 * Checks if the first date is after the second date.
 * @param {Date} date1 The date to check.
 * @param {Date} date2 The date to compare against.
 * @returns {boolean} Returns true if the first date is after the second date.
 */
const isAfter = (date1, date2) => {
  return date1.getTime() > date2.getTime();
};

/**
 * Checks if the first date is before the second date.
 * @param {Date} date1 The date to check.
 * @param {Date} date2 The date to compare against.
 * @returns {boolean} Returns true if the first date is before the second date.
 */
const isBefore = (date1, date2) => {
  return date1.getTime() < date2.getTime();
};

/**
 * Checks if a date is in the future.
 * The date must be valid and after the current date.
 * @param {Date} date The date to check.
 * @returns {boolean} Returns true if the date is in the future.
 */
const isFuture = (date) => {
  return isValid(date) && isAfter(date, new Date());
};

/**
 * Checks if a date is in the past.
 * The date must be valid and before the current date.
 * @param {Date} date The date to check.
 * @returns {boolean} Returns true if the date is in the past.
 */
const isPast = (date) => {
  return isValid(date) && isBefore(date, new Date());
};
