function format(date, pattern) {
  if (!(date instanceof Date)) throw new Error('Invalid Date');

  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const monthsShort = monthsFull.map(m => m.slice(0, 3));

  const daysFull = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const daysShort = daysFull.map(d => d.slice(0, 3));

  const pad = (num, size = 2) => String(num).padStart(size, '0');

  const rawYear = date.getFullYear();
  const absYear = Math.abs(rawYear);
  const isBC = rawYear <= 0;

  const eraShort = isBC ? 'BC' : 'AD';
  const eraLong = isBC ? 'Before Christ' : 'Anno Domini';

  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayOfWeek = date.getDay();

  const hour24 = date.getHours();
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minute = date.getMinutes();
  const second = date.getSeconds();
  const ampm = hour24 < 12 ? 'AM' : 'PM';

  const replacements = {
    'yyyy': pad(absYear, 4),
    'y': String(absYear),
    'GGGG': eraLong,
    'G': eraShort,
    'MMMM': monthsFull[month - 1],
    'MMM': monthsShort[month - 1],
    'MM': pad(month),
    'M': String(month),
    'dd': pad(day),
    'd': String(day),
    'EEEE': daysFull[dayOfWeek],
    'E': daysShort[dayOfWeek],
    'HH': pad(hour24),
    'H': String(hour24),
    'hh': pad(hour12),
    'h': String(hour12),
    'mm': pad(minute),
    'm': String(minute),
    'ss': pad(second),
    's': String(second),
    'a': ampm,
  };

  const tokenRegex = new RegExp(
    Object.keys(replacements).sort((a, b) => b.length - a.length).join('|'),
    'g'
  );

  return pattern.replace(tokenRegex, (match) => replacements[match]);
}
