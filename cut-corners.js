function trunc(num) {
  if (num === 0) return 0;
  let i = 0;
  if (num > 0) {
    while (i + 1 <= num) i++;
  } else {
    while (i - 1 >= num) i--;
  }
  return i;
}

function floor(num) {
  const t = trunc(num);
  return num === t ? t : (num < 0 ? t - 1 : t);
}

function ceil(num) {
  const t = trunc(num);
  return num === t ? t : (num > 0 ? t + 1 : t);
}

function round(num) {
  return floor(num + 0.5);
}
