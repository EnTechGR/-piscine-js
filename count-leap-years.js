const countLeapYears = (date) => {
  if (!(date instanceof Date)) return 0;

  let year = date.getFullYear();
  let month = date.getMonth();  // 0-based (Jan=0)
  let day = date.getDate();

  // Count leap years up to previous year
  let yearsToCount = year - 1;

  let count = Math.floor(yearsToCount / 4)
            - Math.floor(yearsToCount / 100)
            + Math.floor(yearsToCount / 400);

  // Check if current year is leap and date is on or after Feb 29
  const isCurrentYearLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  if (isCurrentYearLeap && (month > 1 || (month === 1 && day >= 29))) {
    count += 1;
  }

  return count;
};
