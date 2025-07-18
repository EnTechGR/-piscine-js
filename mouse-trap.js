// Global variables to keep track of the last created circle, its trapped state, and the box element
let lastCircle = null;
let isTrapped = false;
let boxElement = null;
let boxRect = null; // Stores the bounding rectangle of the box for efficient collision detection

/**
 * setBox()
 * Creates a box element in the center of the page.
 * This box will serve as the trap for the circles.
 * It also calculates and stores the box's dimensions and position.
 */
export function setBox() {
    // Create a new div element for the box
    boxElement = document.createElement('div');
    // Add the 'box' class for styling
    boxElement.classList.add('box');
    // Append the box to the body of the document
    document.body.appendChild(boxElement);

    // After appending, get its bounding rectangle to determine its exact position and dimensions
    // This is crucial for accurate collision detection, as CSS properties like vw/vh might not be immediately available
    // or might change with window resizing.
    // Using setTimeout to ensure the browser has rendered the element and its dimensions are stable.
    setTimeout(() => {
        boxRect = boxElement.getBoundingClientRect();
    }, 0);

    // Add a resize event listener to update boxRect if the window size changes
    window.addEventListener('resize', () => {
        boxRect = boxElement.getBoundingClientRect();
        // If a circle is trapped, re-evaluate its position relative to the new box dimensions
        if (lastCircle && isTrapped) {
            // Recalculate and constrain the trapped circle's position
            const circleWidth = lastCircle.offsetWidth;
            const circleHeight = lastCircle.offsetHeight;

            // Get the current mouse position (approximate, as mousemove might not fire on resize)
            // For a trapped circle, we want it to stay within the box, not necessarily follow the mouse if the box shrinks.
            // We'll just re-constrain its current position.
            let currentLeft = parseFloat(lastCircle.style.left);
            let currentTop = parseFloat(lastCircle.style.top);

            const minX = boxRect.left + 1; // +1 for the border
            const maxX = boxRect.right - circleWidth - 1; // -1 for the border
            const minY = boxRect.top + 1; // +1 for the border
            const maxY = boxRect.bottom - circleHeight - 1; // -1 for the border

            const newLeft = Math.max(minX, Math.min(currentLeft, maxX));
            const newTop = Math.max(minY, Math.min(currentTop, maxY));

            lastCircle.style.left = `${newLeft}px`;
            lastCircle.style.top = `${newTop}px`;
        }
    });
}

/**
 * createCircle()
 * Creates a new circle (div element) at the mouse click position.
 * This function is designed to be called on every click on the page.
 */
export function createCircle() {
    // Add a click event listener to the entire document
    document.addEventListener('click', (event) => {
        // If a circle already exists and is trapped, we don't create a new one.
        // The instructions imply only one circle is active at a time for movement/trapping.
        if (lastCircle && isTrapped) {
            return; // Do not create a new circle if the current one is trapped
        }

        // Remove the previous circle if it exists and wasn't trapped
        if (lastCircle) {
            lastCircle.remove();
        }

        // Create a new div element for the circle
        const circle = document.createElement('div');
        // Add the 'circle' class for styling
        circle.classList.add('circle');
        // Set the background color to white as per instructions
        circle.style.backgroundColor = 'white';
        // Set the position to absolute to allow precise positioning
        circle.style.position = 'absolute';

        // Position the circle at the mouse click coordinates.
        // We subtract half of the circle's width/height (50px / 2 = 25px)
        // to center the circle directly under the mouse cursor.
        circle.style.left = `${event.clientX - 25}px`;
        circle.style.top = `${event.clientY - 25}px`;

        // Append the new circle to the body
        document.body.appendChild(circle);

        // Update the global lastCircle reference to the newly created circle
        lastCircle = circle;
        // Reset the trapped status for the new circle
        isTrapped = false;
    });
}

/**
 * moveCircle()
 * Makes the last created circle follow the mouse cursor.
 * If the circle enters the box and is entirely inside, it gets trapped and turns purple.
 * Once trapped, it cannot escape the box.
 */
export function moveCircle() {
    // Add a mousemove event listener to the entire document
    document.addEventListener('mousemove', (event) => {
        // Ensure there is a circle to move and the box exists
        if (!lastCircle || !boxRect) {
            return;
        }

        // Get the current dimensions of the circle.
        // Assuming a fixed size of 50px as per CSS, but using offsetWidth/Height for robustness.
        const circleWidth = lastCircle.offsetWidth;
        const circleHeight = lastCircle.offsetHeight;

        // Calculate the target position for the circle based on mouse coordinates,
        // centering the circle on the cursor.
        let targetX = event.clientX - circleWidth / 2;
        let targetY = event.clientY - circleHeight / 2;

        if (!isTrapped) {
            // If the circle is not yet trapped, it follows the mouse freely
            lastCircle.style.left = `${targetX}px`;
            lastCircle.style.top = `${targetY}px`;

            // Get the current bounding rectangle of the circle
            const circleRect = lastCircle.getBoundingClientRect();

            // Check if the circle is entirely inside the box, considering the 1px border.
            // The circle's left edge must be greater than the box's left edge + 1px border.
            // The circle's right edge must be less than the box's right edge - 1px border.
            // Similar logic applies to top and bottom edges.
            const isStrictlyInside =
                circleRect.left > boxRect.left + 1 &&
                circleRect.right < boxRect.right - 1 &&
                circleRect.top > boxRect.top + 1 &&
                circleRect.bottom < boxRect.bottom - 1;

            if (isStrictlyInside) {
                // If the circle is entirely inside the box, trap it
                isTrapped = true;
                // Change its background color to purple
                lastCircle.style.backgroundColor = 'var(--purple)';
            }
        } else {
            // If the circle is trapped, constrain its movement within the box
            // Calculate the minimum and maximum allowed coordinates for the circle's top-left corner
            // These values account for the 1px border of the box.
            const minX = boxRect.left + 1;
            const maxX = boxRect.right - circleWidth - 1;
            const minY = boxRect.top + 1;
            const maxY = boxRect.bottom - circleHeight - 1;

            // Constrain the targetX and targetY to stay within the box boundaries
            const constrainedX = Math.max(minX, Math.min(targetX, maxX));
            const constrainedY = Math.max(minY, Math.min(targetY, maxY));

            // Update the circle's position with the constrained values
            lastCircle.style.left = `${constrainedX}px`;
            lastCircle.style.top = `${constrainedY}px`;
        }
    });
}
