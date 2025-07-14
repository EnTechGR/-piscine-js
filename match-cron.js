/**
 * Matches a simplified cron pattern against a Date.
 * Supports only numbers and * wildcards.
 *
 * @param {string} pattern - A cron pattern with 5 space-separated fields.
 * @param {Date} date - A valid JavaScript Date object.
 * @returns {boolean} Whether the cron matches the given date.
 */
const matchCron = (pattern, date) => {
  const [min, hour, day, month, weekday] = pattern.split(' ');
  
  const cronParts = [
    parseInt(date.getMinutes(), 10),
    parseInt(date.getHours(), 10),
    parseInt(date.getDate(), 10),
    parseInt(date.getMonth() + 1, 10),     // JS months are 0-based
    ((date.getDay() + 6) % 7) + 1          // JS: 0=Sunday, Cron: 1=Monday..7=Sunday
  ];

  return [min, hour, day, month, weekday].every((val, i) =>
    val === '*' || Number(val) === cronParts[i]
  );
};
