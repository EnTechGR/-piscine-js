/**
 * Checks if a given value can be converted into a valid Date.
 * @param {*} date The value to validate.
 * @returns {boolean} True if the value is a valid date.
 */
const isValid = (date) => {
  const d = new Date(date);
  return !isNaN(d.getTime());
};

/**
 * Checks if the first date is after the second date.
 * @param {*} date1 The date to check.
 * @param {*} date2 The date to compare against.
 * @returns {boolean}
 */
const isAfter = (date1, date2) => {
  return new Date(date1).getTime() > new Date(date2).getTime();
};

/**
 * Checks if the first date is before the second date.
 * @param {*} date1 The date to check.
 * @param {*} date2 The date to compare against.
 * @returns {boolean}
 */
const isBefore = (date1, date2) => {
  return new Date(date1).getTime() < new Date(date2).getTime();
};

/**
 * Checks if a date is in the future.
 * @param {*} date The date to check.
 * @returns {boolean}
 */
const isFuture = (date) => {
  return isValid(date) && isAfter(date, new Date());
};

/**
 * Checks if a date is in the past.
 * @param {*} date The date to check.
 * @returns {boolean}
 */
const isPast = (date) => {
  return isValid(date) && isBefore(date, new Date());
};
