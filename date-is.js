/**
 * Checks if a value is a valid Date or timestamp.
 * Accepts:
 *   - Date objects (must be valid)
 *   - Numbers that convert to a valid date (e.g., timestamps)
 * Rejects:
 *   - Strings (even valid ones like '2013-01-01')
 *   - NaN
 *   - Invalid Dates
 */
const isValid = (date) => {
  // Accept if it's a Date instance and valid
  if (date instanceof Date) {
    return !isNaN(date.getTime());
  }
  // Accept if it's a number and can produce a valid Date
  if (typeof date === 'number') {
    const d = new Date(date);
    return !isNaN(d.getTime());
  }
  // All else is invalid
  return false;
};

/**
 * Checks if the first date is after the second.
 * Accepts Dates or numbers.
 */
const isAfter = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return !isNaN(d1) && !isNaN(d2) && d1.getTime() > d2.getTime();
};

/**
 * Checks if the first date is before the second.
 * Accepts Dates or numbers.
 */
const isBefore = (date1, date2) => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);
  return !isNaN(d1) && !isNaN(d2) && d1.getTime() < d2.getTime();
};

/**
 * Checks if a date is in the future.
 */
const isFuture = (date) => {
  return isValid(date) && isAfter(date, Date.now());
};

/**
 * Checks if a date is in the past.
 */
const isPast = (date) => {
  return isValid(date) && isBefore(date, Date.now());
};
