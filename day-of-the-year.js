/**
 * Returns the day of the year for the given date.
 * (Number of days since January 1, inclusive)
 * @param {Date} date
 * @returns {number}
 */
const dayOfTheYear = (date) => {
  if (!(date instanceof Date)) return NaN;

  const startOfYear = new Date(date.getFullYear(), 0, 1); // Jan 1 of the year
  const diffMs = date - startOfYear; // milliseconds difference
  const msPerDay = 1000 * 60 * 60 * 24;

  return Math.floor(diffMs / msPerDay) + 1;
};
