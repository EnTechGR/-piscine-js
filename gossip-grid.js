import { gossips } from './gossip-grid.data.js';

export const grid = () => {
  const body = document.body;

  // Create and prepend the range controls
  const rangesDiv = document.createElement('div');
  rangesDiv.classList.add('ranges');

  // Width range
  const widthRange = document.createElement('div');
  widthRange.classList.add('range');
  widthRange.innerHTML = `
    <label for="width">Width</label>
    <input type="range" id="width" min="200" max="800" value="250">
    <span id="widthValue">250px</span>
  `;
  rangesDiv.appendChild(widthRange);

  // Font size range
  const fontSizeRange = document.createElement('div');
  fontSizeRange.classList.add('range');
  fontSizeRange.innerHTML = `
    <label for="fontSize">Font Size</label>
    <input type="range" id="fontSize" min="20" max="40" value="20">
    <span id="fontSizeValue">20px</span>
  `;
  rangesDiv.appendChild(fontSizeRange);

  // Background lightness range
  const backgroundRange = document.createElement('div');
  backgroundRange.classList.add('range');
  backgroundRange.innerHTML = `
    <label for="background">Background</label>
    <input type="range" id="background" min="20" max="75" value="50">
    <span id="backgroundValue">50%</span>
  `;
  rangesDiv.appendChild(backgroundRange);

  body.prepend(rangesDiv);

  // Function to apply styles to all gossip cards
  const applyStyles = () => {
    const width = document.getElementById('width').value;
    const fontSize = document.getElementById('fontSize').value;
    const lightness = document.getElementById('background').value;

    document.getElementById('widthValue').textContent = `${width}px`;
    document.getElementById('fontSizeValue').textContent = `${fontSize}px`;
    document.getElementById('backgroundValue').textContent = `${lightness}%`;

    document.querySelectorAll('.gossip').forEach((card) => {
      card.style.width = `${width}px`;
      card.style.fontSize = `${fontSize}px`;
      card.style.backgroundColor = `hsl(280, 50%, ${lightness}%)`;
    });
  };

  // First gossip card is the form
  const formGossip = document.createElement('div');
  formGossip.classList.add('gossip');

  const form = document.createElement('form');

  const textarea = document.createElement('textarea');
  textarea.placeholder = 'Share your gossip here...';

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Share gossip!';

  form.appendChild(textarea);
  form.appendChild(button);
  formGossip.appendChild(form);
  body.appendChild(formGossip);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = textarea.value.trim();
    if (text) {
      const newCard = document.createElement('div');
      newCard.classList.add('gossip');
      newCard.textContent = text;
      body.insertBefore(newCard, formGossip.nextSibling);
      textarea.value = '';
      applyStyles();
    }
  });

  // Render all existing gossips
  gossips.forEach((text) => {
    const card = document.createElement('div');
    card.classList.add('gossip');
    card.textContent = text;
    body.appendChild(card);
  });

  // Add event listeners for sliders
  document.getElementById('width').addEventListener('input', applyStyles);
  document.getElementById('fontSize').addEventListener('input', applyStyles);
  document.getElementById('background').addEventListener('input', applyStyles);

  // Initial style application
  applyStyles();
};
