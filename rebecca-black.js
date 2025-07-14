/**
 * Returns true if the date is a Friday.
 * @param {Date} date
 * @returns {boolean}
 */
const isFriday = (date) => date.getDay() === 5;

/**
 * Returns true if the date falls on a weekend (Saturday or Sunday).
 * @param {Date} date
 * @returns {boolean}
 */
const isWeekend = (date) => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

/**
 * Returns true if the year of the date is a leap year.
 * @param {Date} date
 * @returns {boolean}
 */
const isLeapYear = (date) => {
  const year = date.getFullYear();
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
};

/**
 * Returns true if the date is the last day of the month.
 * @param {Date} date
 * @returns {boolean}
 */
const isLastDayOfMonth = (date) => {
  const test = new Date(date);
  test.setDate(test.getDate() + 1);
  return test.getDate() === 1;
};
