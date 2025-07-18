/**
 * Generates a board of letters with increasing size and boldness,
 * simulating a Monoyer chart for ocular skills measurement.
 */
export function generateLetters() {
  const body = document.body;
  const totalLetters = 120; // Total number of letter divs to generate

  // Loop to create 120 div elements
  for (let i = 0; i < totalLetters; i++) {
    const div = document.createElement('div');

    // Randomly pick an uppercase letter
    const randomCharCode = Math.floor(Math.random() * 26) + 65; // ASCII A-Z
    div.textContent = String.fromCharCode(randomCharCode);

    // Calculate font-size: grows from 11px to 130px
    // The size increases linearly with the index (i)
    const fontSize = 11 + (119 * i / (totalLetters - 1)); // (max_size - min_size) * (current_index / (total_elements - 1))
    div.style.fontSize = `${fontSize}px`;

    // Determine font-weight based on the third of the letters
    let fontWeight;
    if (i < totalLetters / 3) {
      fontWeight = 300; // First third
    } else if (i < (2 * totalLetters) / 3) {
      fontWeight = 400; // Second third
    } else {
      fontWeight = 600; // Last third
    }
    div.style.fontWeight = fontWeight;

    // Append the created div to the body
    body.appendChild(div);
  }
}