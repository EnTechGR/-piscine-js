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

  // Create form container (not a gossip div!)
  const formContainer = document.createElement('div');

  const form = document.createElement('form');
  const textarea = document.createElement('textarea');
  textarea.placeholder = 'Share your gossip here...';

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Share gossip!';

  form.appendChild(textarea);
  form.appendChild(button);
  formContainer.appendChild(form);
  body.appendChild(formContainer);

  // Add gossip div container after form
  const gossipContainer = document.createElement('div');
  body.appendChild(gossipContainer);

  // Add initial gossips
  gossips.forEach((text) => {
    const div = document.createElement('div');
    div.classList.add('gossip');
    div.textContent = text;
    gossipContainer.appendChild(div);
  });

  // Function to apply styles
  const applyStyles = () => {
    const width = document.getElementById('width').value;
    const fontSize = document.getElementById('fontSize').value;
    const lightness = document.getElementById('background').value;

    document.getElementById('widthValue').textContent = `${width}px`;
    document.getElementById('fontSizeValue').textContent = `${fontSize}px`;
    document.getElementById('backgroundValue').textContent = `${lightness}%`;

    document.querySelectorAll('.gossip').forEach((el) => {
      el.style.width = `${width}px`;
      el.style.fontSize = `${fontSize}px`;
      el.style.backgroundColor = `hsl(280, 50%, ${lightness}%)`;
    });
  };

  // Form submission handler
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = textarea.value.trim();
    if (value) {
      const newGossip = document.createElement('div');
      newGossip.classList.add('gossip');
      newGossip.textContent = value;
      gossipContainer.prepend(newGossip); // Prepend so it's the first gossip
      textarea.value = '';
      applyStyles();
    }
  });

  // Range listeners
  document.getElementById('width').addEventListener('input', applyStyles);
  document.getElementById('fontSize').addEventListener('input', applyStyles);
  document.getElementById('background').addEventListener('input', applyStyles);

  applyStyles();
};
