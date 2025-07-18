// get-them-all.js

export const getArchitects = () => {
  const all = Array.from(document.querySelectorAll('a, span'));
  const architects = all.filter(el => el.tagName.toLowerCase() === 'a');
  const nonArchitects = all.filter(el => el.tagName.toLowerCase() !== 'a');
  return [architects, nonArchitects];
};

export const getClassical = () => {
  const [architects] = getArchitects();
  const classical = architects.filter(el => el.classList.contains('classical'));
  const nonClassical = architects.filter(el => !el.classList.contains('classical'));
  return [classical, nonClassical];
};

export const getActive = () => {
  const [classical] = getClassical();
  const active = classical.filter(el => el.classList.contains('active'));
  const inactive = classical.filter(el => !el.classList.contains('active'));
  return [active, inactive];
};

export const getBonannoPisano = () => {
  const [activeClassical] = getActive();
  const target = activeClassical.find(el => el.id === 'BonannoPisano');
  const others = activeClassical.filter(el => el.id !== 'BonannoPisano');
  return [target, others];
};
