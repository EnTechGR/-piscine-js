const sunnySunday = (date) => {
  if (!(date instanceof Date)) return null;

  const msPerDay = 24 * 60 * 60 * 1000;

  // Base date: 0001-01-01 (Monday)
  const baseDate = Date.UTC(1, 0, 1);

  // Current date in UTC midnight
  const currentDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

  // Difference in days
  const diffDays = Math.floor((currentDate - baseDate) / msPerDay);

  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const dayIndex = diffDays % 6;

  return weekdays[dayIndex];
};
