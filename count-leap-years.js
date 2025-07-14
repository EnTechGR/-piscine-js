/**
 * Counts the number of leap years from year 1 to the year of the given date (inclusive).
 * @param {Date} date
 * @returns {number}
 */
const countLeapYears = (date) => {
  if (!(date instanceof Date)) return 0;

  const year = date.getFullYear();

  return Math.floor(year / 4) - Math.floor(year / 100) + Math.floor(year / 400);
};
