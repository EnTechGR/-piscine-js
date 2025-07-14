const countLeapYears = (date) => {
  if (!(date instanceof Date)) return 0;

  const year = date.getFullYear() - 1;

  return Math.floor(year / 4)
       - Math.floor(year / 100)
       + Math.floor(year / 400);
};

