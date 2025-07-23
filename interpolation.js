export const interpolation = ({ step, start, end, callback, duration }) => {
  const delta = (end - start) / step;
  const delay = duration / step;

  let i = 0;

  const schedule = () => {
    if (i >= step) return;

    const x = start + delta * i;
    const y = ((i + 1) / step) * duration;
    callback([x, y]);

    i++;
    setTimeout(schedule, delay);
  };

  schedule();
};
