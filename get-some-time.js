/**
 * Returns the date of the first day (Monday) of a given week in a given year.
 * @param {number} weekNumber - Week number (1-53)
 * @param {string} year - Year as a string (e.g., "2025")
 * @returns {string} Date in format "dd-mm-yyyy"
 */
const firstDayWeek = (weekNumber, year) => {
  const jan1 = new Date(`${year}-01-01`);
  const jan1Day = jan1.getDay(); // 0 (Sun) to 6 (Sat)

  // Compute the first Monday of the year (or Jan 1 if it's already Monday)
  const daysToMonday = (jan1Day === 0) ? 1 : (8 - jan1Day) % 7;
  const firstWeekMonday = new Date(jan1);
  firstWeekMonday.setDate(jan1.getDate() - jan1Day + 1 + (jan1Day === 0 ? 0 : 0));

  // Add (weekNumber - 1) * 7 days
  const targetMonday = new Date(firstWeekMonday);
  targetMonday.setDate(firstWeekMonday.getDate() + (weekNumber - 1) * 7);

  // Clamp to Jan 1st if the calculated Monday is before it
  const firstDay = targetMonday < jan1 ? jan1 : targetMonday;

  const dd = String(firstDay.getDate()).padStart(2, '0');
  const mm = String(firstDay.getMonth() + 1).padStart(2, '0');
  const yyyy = firstDay.getFullYear();

  return `${dd}-${mm}-${yyyy}`;
};
