// Import the styles array from the data file.
import { styles } from './pimp-my-style.data.js';

// Initialize a counter to keep track of the current style index.
// This variable needs to be outside the pimp function to maintain its state across multiple clicks.
let styleIndex = 0;

// A flag to indicate whether the function is currently in the "removing classes" phase.
// This helps manage the adding and removing cycle.
let removing = false;

/**
 * The pimp function is triggered on each click on the button.
 * It dynamically alters the button's class list by adding styles in order,
 * and then removing them in a LIFO (Last-In, First-Out) fashion.
 * It also manages the 'unpimp' class based on the current phase (adding or removing).
 *
 * @param {Event} event - The event object provided by the event listener.
 * We use event.currentTarget to reliably get the button element.
 */
export const pimp = (event) => {
  // Get a direct reference to the button element that was clicked.
  // This ensures we are always manipulating the correct DOM element.
  const buttonElement = event.currentTarget;

  // Check if we are currently in the phase of adding classes.
  if (!removing) {
    // If adding, ensure the 'unpimp' class is not present.
    buttonElement.classList.remove('unpimp');

    // Add the next style from the 'styles' array to the button's class list.
    buttonElement.classList.add(styles[styleIndex]);
    // Increment the index to point to the next style for the subsequent click.
    styleIndex++;

    // If all styles have been added (styleIndex equals the total number of styles),
    // switch to the removing phase for the next click and add the 'unpimp' class.
    if (styleIndex === styles.length) {
      removing = true; // Set flag to true to indicate we are now in the removing phase.
      buttonElement.classList.add('unpimp'); // Add 'unpimp' class as per example.
    }
  } else {
    // We are in the phase of removing classes.
    // Decrement the index to target the last added class for removal.
    styleIndex--;
    // Remove the style from the button's class list.
    buttonElement.classList.remove(styles[styleIndex]);

    // If all styles have been removed (styleIndex is back to 0),
    // switch back to the adding phase for the next click and remove the 'unpimp' class.
    if (styleIndex === 0) {
      removing = false; // Set flag to false to indicate we are back to the adding phase.
      buttonElement.classList.remove('unpimp'); // Remove 'unpimp' class as per example.
    }
  }
};
