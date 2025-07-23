export const interpolation = ({ step, start, end, callback, duration }) => {
  const delay = duration / step;
  const delta = (end - start) / step;

  for (let i = 0; i < step; i++) {
    const x = start + delta * i;
    const y = ((i + 1) / step) * duration;

    setTimeout(() => {
      callback([x, y]);
    }, delay * i);
  }
};
