// where-do-we-go.js

import { places } from './where-do-we-go.data.js';

export function explore() {
  // Helper: convert DMS latitude to signed decimal
  const toDecimal = coordStr => {
    const [deg, rest]      = coordStr.split('°');
    const [min, secDir]    = rest.split("'");
    const [sec, dirLetter] = secDir.split('"');
    let dec = Number(deg)
            + Number(min) / 60
            + Number(sec) / 3600;
    if (dirLetter === 'S') dec = -dec;
    return dec;
  };

  // 1. Sort north→south
  const sorted = [...places].sort((a, b) => {
    const latA = toDecimal(a.coordinates.split(' ')[0]);
    const latB = toDecimal(b.coordinates.split(' ')[0]);
    return latB - latA;
  });

  // 2. Build one full‑screen section per place
  sorted.forEach(place => {
    const baseName = place.name.split(',')[0];
    const fileName = baseName
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-');

    const sec = document.createElement('section');
    sec.style.background = 
      `url(./where-do-we-go_images/${fileName}.jpg) no-repeat center center`;
    sec.style.backgroundSize = 'cover';
    document.body.appendChild(sec);
  });

  // 3. Create & append the location link + compass
  const locA   = document.createElement('a');
  const dirDiv = document.createElement('div');
  locA.className   = 'location';
  dirDiv.className = 'direction';
  locA.target      = '_blank';  // open in new tab
  document.body.appendChild(locA);
  document.body.appendChild(dirDiv);

  // 4. Watch the midpoint of each section to update the link
  const sections   = Array.from(document.querySelectorAll('section'));
  let lastY        = window.pageYOffset;
  let currentIndex = 0;

  const updateLocation = (idx, scrollY) => {
    const p = sorted[idx];
    locA.textContent = `${p.name}\n${p.coordinates}`;
    locA.style.color = p.color;

    // <-- HERE’S THE CHANGE: put coords in the path, not the query param
    locA.href = `https://www.google.com/maps/search/${encodeURI(p.coordinates)}`;

    dirDiv.textContent = scrollY > lastY ? 'S' : 'N';
    lastY = scrollY;
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = sections.indexOf(entry.target);
        if (idx !== currentIndex) {
          currentIndex = idx;
          updateLocation(idx, window.pageYOffset);
        }
      }
    });
  }, {
    root: null,
    rootMargin: `-${window.innerHeight / 2}px 0px -${window.innerHeight / 2}px 0px`,
    threshold: 0,
  });

  sections.forEach(sec => observer.observe(sec));

  // 5. Kick things off
  updateLocation(0, 0);
}