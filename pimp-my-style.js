// Import the styles array from the data file.
import { styles } from './pimp-my-style.data.js';

// Get the button element from the DOM.
// This assumes the button has the class 'button' and is the first one found.
const button = document.querySelector('.button');

// Initialize a counter to keep track of the current style index.
let styleIndex = 0;

/**
 * The pimp function is triggered on each click on the page.
 * It alters the button's class by adding or removing styles from the 'styles' array.
 * It also toggles the 'unpimp' class based on whether classes are being added or removed.
 */
export const pimp = () => {
  // Check if we are currently adding classes.
  if (styleIndex < styles.length) {
    // If we are adding classes, ensure the 'unpimp' class is removed.
    button.classList.remove('unpimp');
    // Add the next style from the array to the button's class list.
    button.classList.add(styles[styleIndex]);
    // Increment the style index for the next click.
    styleIndex++;
  } else {
    // If we have reached the end of the styles array, start removing classes.
    // Toggle the 'unpimp' class on when removing classes.
    button.classList.add('unpimp');
    // Decrement the style index to get the last added style.
    styleIndex--;
    // Remove the last added style from the button's class list.
    button.classList.remove(styles[styleIndex]);

    // If all styles have been removed (styleIndex is 0),
    // remove the 'unpimp' class and reset the index to start adding again.
    if (styleIndex === 0) {
      button.classList.remove('unpimp');
    }
  }
};
