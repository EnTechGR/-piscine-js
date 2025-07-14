const sunnySunday = (date) => {
  if (!(date instanceof Date)) return null;

  // Base date: 0001-01-01 (Monday)
  const baseDate = new Date(Date.UTC(1, 0, 1)); // Jan 1, year 1, UTC

  // Normalize both dates to UTC midnight to avoid timezone issues
  const current = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));

  // Calculate difference in days
  const msPerDay = 1000 * 60 * 60 * 24;
  const diffDays = Math.floor((current - baseDate) / msPerDay);

  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Map diffDays modulo 6 to a weekday
  const dayIndex = diffDays % 6;

  return weekdays[dayIndex];
};
