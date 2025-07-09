function trunc(num) {
  if (num === 0) return 0;
  let n = num;
  let int = 0;
  let step = 1;

  // Use exponential stepping for speed
  while (step * 2 <= Math.abs(n)) step *= 2;

  while (step >= 1) {
    if (n > 0 && int + step <= n) {
      int += step;
    } else if (n < 0 && int - step >= n) {
      int -= step;
    }
    step = step / 2;
  }

  return int;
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
