const sunnySunday = (date) => {
  if (!(date instanceof Date)) return null;

  const msPerDay = 24 * 60 * 60 * 1000;
  const mod = (n, m) => ((n % m) + m) % m;

  const baseDate = Date.UTC(1, 0, 1); // 0001-01-01 (Monday)
  const currentDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());

  const diffDays = Math.floor((currentDate - baseDate) / msPerDay);

  const weekdays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const dayIndex = mod(diffDays, 6);

  return weekdays[dayIndex];
};
