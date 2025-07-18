import { colors } from './fifty-shades-of-cold.data.js';

/**
 * Generates CSS classes for each color in the colors array and injects them into a <style> tag in the document head.
 * Each class sets the background property to the corresponding color name.
 */
export function generateClasses() {
  const styleTag = document.createElement('style'); // Create a new style element
  let cssRules = ''; // Initialize an empty string to store CSS rules

  // Iterate over each color in the imported colors array
  colors.forEach(color => {
    // Append a CSS rule for each color: .colorName { background: colorName; }
    cssRules += `.${color} {\n  background: ${color};\n}\n`;
  });

  styleTag.textContent = cssRules; // Set the text content of the style tag to the generated CSS rules
  document.head.appendChild(styleTag); // Append the style tag to the document's head
}

/**
 * Generates <div> elements for "cold" shades (colors containing specific keywords)
 * and appends them to the document body. Each div has a class corresponding to its color
 * and displays the color name as its text content.
 */
export function generateColdShades() {
  const coldKeywords = ['aqua', 'blue', 'turquoise', 'green', 'cyan', 'navy', 'purple']; // Keywords to identify "cold" colors

  // Iterate over each color in the imported colors array
  colors.forEach(color => {
    // Check if the current color's name includes any of the "cold" keywords
    const isColdShade = coldKeywords.some(keyword => color.includes(keyword));

    if (isColdShade) {
      const div = document.createElement('div'); // Create a new div element
      div.classList.add(color); // Add the color name as a class to the div
      div.textContent = color; // Set the text content of the div to the color name
      document.body.appendChild(div); // Append the div to the document body
    }
  });
}

/**
 * Replaces the classes of all other <div> elements on the page with the class of the clicked shade.
 * This effectively changes the background color of all other divs to the chosen shade.
 * @param {string} chosenShade - The name of the color (shade) of the clicked element.
 */
export function choseShade(chosenShade) {
  const divs = [...document.querySelectorAll('div')]; // Get all div elements on the page

  divs.forEach(div => {
    // Check if the current div is not the one that was clicked
    if (div.textContent !== chosenShade) {
      // Remove all existing classes from the div
      while (div.classList.length > 0) {
        div.classList.remove(div.classList[0]);
      }
      // Add the chosen shade's class to the div
      div.classList.add(chosenShade);
    }
  });
}
