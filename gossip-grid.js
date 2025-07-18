import { gossips } from './gossip-grid.data.js';

export const grid = () => {
  const body = document.body;

  // Create ranges div
  const rangesDiv = document.createElement('div');
  rangesDiv.classList.add('ranges');

  // Width range input
  const widthRange = document.createElement('div');
  widthRange.classList.add('range');
  widthRange.innerHTML = `
    <label for="width">Width</label>
    <input type="range" id="width" min="200" max="800" value="250">
    <span id="widthValue">250px</span>
  `;
  rangesDiv.appendChild(widthRange);

  // Font size range input
  const fontSizeRange = document.createElement('div');
  fontSizeRange.classList.add('range');
  fontSizeRange.innerHTML = `
    <label for="fontSize">Font Size</label>
    <input type="range" id="fontSize" min="20" max="40" value="20">
    <span id="fontSizeValue">20px</span>
  `;
  rangesDiv.appendChild(fontSizeRange);

  // Background lightness range input
  const backgroundRange = document.createElement('div');
  backgroundRange.classList.add('range');
  backgroundRange.innerHTML = `
    <label for="background">Background</label>
    <input type="range" id="background" min="20" max="75" value="50">
    <span id="backgroundValue">50%</span>
  `;
  rangesDiv.appendChild(backgroundRange);

  body.prepend(rangesDiv);

  // Create the first gossip div with form and exact textContent
  const formGossipDiv = document.createElement('div');
  formGossipDiv.classList.add('gossip');

  // Add exact text node first to match the test
  const labelText = document.createTextNode('Share gossip!');
  formGossipDiv.appendChild(labelText);

  const form = document.createElement('form');
  const textarea = document.createElement('textarea');
  textarea.placeholder = 'Share your gossip here...';

  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Share gossip!';

  form.appendChild(textarea);
  form.appendChild(button);
  formGossipDiv.appendChild(form);
  body.appendChild(formGossipDiv);

  // Handle form submission
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const newGossipText = textarea.value.trim();
    if (newGossipText) {
      const newGossipDiv = document.createElement('div');
      newGossipDiv.classList.add('gossip');
      newGossipDiv.classList.add('fade-in'); // Optional animation class
      newGossipDiv.textContent = newGossipText;
      body.insertBefore(newGossipDiv, formGossipDiv.nextSibling);
      textarea.value = '';
      applyStyles();
    }
  });

  // Display existing gossips
  gossips.forEach((gossipText) => {
    const gossipDiv = document.createElement('div');
    gossipDiv.classList.add('gossip');
    gossipDiv.textContent = gossipText;
    body.appendChild(gossipDiv);
  });

  // Function to get all gossip elements
  const allGossips = () => document.querySelectorAll('.gossip');

  // Function to apply styles based on range inputs
  const applyStyles = () => {
    const width = document.getElementById('width').value;
    const fontSize = document.getElementById('fontSize').value;
    const backgroundLightness = document.getElementById('background').value;

    document.getElementById('widthValue').textContent = `${width}px`;
    document.getElementById('fontSizeValue').textContent = `${fontSize}px`;
    document.getElementById('backgroundValue').textContent = `${backgroundLightness}%`;

    allGossips().forEach((gossip) => {
      gossip.style.width = `${width}px`;
      gossip.style.fontSize = `${fontSize}px`;
      gossip.style.backgroundColor = `hsl(280, 50%, ${backgroundLightness}%)`;
    });
  };

  // Add event listeners for range inputs
  document.getElementById('width').addEventListener('input', applyStyles);
  document.getElementById('fontSize').addEventListener('input', applyStyles);
  document.getElementById('background').addEventListener('input', applyStyles);

  // Initial style application
  applyStyles();
};
