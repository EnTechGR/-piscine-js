/**
 * Returns the Monday of the given week number in a given year.
 * @param {number} weekNumber - The week number (1–53)
 * @param {string} year - The year (e.g. '0001', '2025')
 * @returns {string} Date string in format dd-mm-yyyy
 */
const firstDayWeek = (weekNumber, year) => {
  const jan1 = new Date(`${year}-01-01`);
  const jan1Day = jan1.getDay(); // 0 (Sun) to 6 (Sat)

  // Calculate the Monday of week 1
  const mondayOffset = jan1Day === 0 ? -6 : 1 - jan1Day;
  const firstMonday = new Date(jan1);
  firstMonday.setDate(jan1.getDate() + mondayOffset);

  // Compute target week's Monday
  const targetMonday = new Date(firstMonday);
  targetMonday.setDate(firstMonday.getDate() + (weekNumber - 1) * 7);

  // Clamp to Jan 1 if week starts in previous year
  if (targetMonday < jan1) {
    targetMonday.setTime(jan1.getTime());
  }

  const dd = String(targetMonday.getDate()).padStart(2, '0');
  const mm = String(targetMonday.getMonth() + 1).padStart(2, '0');
  const yyyy = String(targetMonday.getFullYear()).padStart(4, '0');

  return `${dd}-${mm}-${yyyy}`;
};
