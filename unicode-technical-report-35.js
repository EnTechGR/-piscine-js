function format(date, pattern) {
  if (!(date instanceof Date)) throw new Error('Invalid Date');

  const eras = {
    AD: 'Anno Domini',
  };

  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const monthsShort = monthsFull.map(m => m.slice(0, 3));

  const daysFull = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const daysShort = daysFull.map(d => d.slice(0, 3));

  // Helper to pad numbers
  const pad = (num, size = 2) => String(num).padStart(size, '0');

  // Extract date components
  const year = date.getFullYear();
  const month = date.getMonth() + 1; // 1-based month
  const day = date.getDate();
  const dayOfWeek = date.getDay(); // 0=Sun ... 6=Sat
  const hour24 = date.getHours();
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minute = date.getMinutes();
  const second = date.getSeconds();
  const ampm = hour24 < 12 ? 'AM' : 'PM';
  const eraShort = 'AD'; // Assume AD for simplicity
  const eraLong = eras[eraShort];

  // Token replacements map, longest tokens first to avoid partial replacement
  const replacements = {
    'yyyy': String(year).padStart(4, '0'),
    'y': String(year),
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

  // We need to replace tokens in pattern respecting longest first
  // So build a regex from keys sorted by length descending
  const tokenRegex = new RegExp(Object.keys(replacements).sort((a,b) => b.length - a.length).join('|'), 'g');

  // Replace tokens with values
  return pattern.replace(tokenRegex, (match) => replacements[match]);
}
