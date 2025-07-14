/**
 * Returns the day of the year for the given date.
 * (Number of days since January 1, inclusive)
 * @param {Date} date
 * @returns {number}
 */
const dayOfTheYear = (date) => {
  if (!(date instanceof Date)) return NaN;

  const year = date.getFullYear();

  // Create a date for January 1 of the same year at midnight UTC
  const startOfYear = new Date(Date.UTC(year, 0, 1));

  // Create a date for the input date at midnight UTC
  const currentDate = new Date(Date.UTC(year, date.getMonth(), date.getDate()));

  const msPerDay = 1000 * 60 * 60 * 24;
  const diffMs = currentDate - startOfYear;

  return Math.floor(diffMs / msPerDay) + 1;
};

