// Global variables to keep track of the last created circle and the box element
let lastCircle = null;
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
        // If the last circle exists and is trapped, re-evaluate its position relative to the new box dimensions
        if (lastCircle.dataset.isTrapped === 'false') {
    lastCircle.style.left = `${targetX}px`;
    lastCircle.style.top = `${targetY}px`;

    const circleCenterX = event.clientX;
    const circleCenterY = event.clientY;
    const circleRadius = circleWidth / 2;

    const isStrictlyInside =
        circleCenterX - circleRadius > boxRect.left &&
        circleCenterX + circleRadius < boxRect.right &&
        circleCenterY - circleRadius > boxRect.top &&
        circleCenterY + circleRadius < boxRect.bottom;

    if (isStrictlyInside) {
        lastCircle.dataset.isTrapped = 'true';
        lastCircle.style.background = 'var(--purple)';
    }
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
        // Create a new div element for the circle
        const circle = document.createElement('div');
        // Add the 'circle' class for styling
        circle.classList.add('circle');
        // Set the background color to white as per instructions
        // Changed from backgroundColor to background to match test expectations
        circle.style.background = 'white';
        // Set the position to absolute to allow precise positioning
        circle.style.position = 'absolute';
        // Initialize the 'isTrapped' data attribute for this specific circle
        circle.dataset.isTrapped = 'false';

        // Position the circle at the mouse click coordinates.
        // We subtract half of the circle's width/height (50px / 2 = 25px)
        // to center the circle directly under the mouse cursor.
        circle.style.left = `${event.clientX - 25}px`;
        circle.style.top = `${event.clientY - 25}px`;

        // Append the new circle to the body
        document.body.appendChild(circle);

        // Update the global lastCircle reference to the newly created circle
        lastCircle = circle;
    });
}

/**
 * moveCircle()
 * Makes the last created circle follow the mouse cursor.
 * If the circle enters the box and is entirely inside, it gets trapped and turns purple.
 * Once trapped, it cannot escape the box.
 */
export function moveCircle() {
    document.addEventListener('mousemove', (event) => {
        if (!lastCircle || !boxRect) return;

        const circleWidth = lastCircle.offsetWidth;
        const circleHeight = lastCircle.offsetHeight;

        const circleRadius = circleWidth / 2;

        // Mouse position represents the circle center
        const centerX = event.clientX;
        const centerY = event.clientY;

        const targetX = centerX - circleRadius;
        const targetY = centerY - circleRadius;

        if (lastCircle.dataset.isTrapped === 'false') {
            lastCircle.style.left = `${targetX}px`;
            lastCircle.style.top = `${targetY}px`;

            const insideBox =
                centerX > boxRect.left + circleRadius &&
                centerX < boxRect.right - circleRadius &&
                centerY > boxRect.top + circleRadius &&
                centerY < boxRect.bottom - circleRadius;

            if (insideBox) {
                lastCircle.dataset.isTrapped = 'true';
                lastCircle.style.background = 'var(--purple)';
            }
        } else {
            // Constrain movement so circle stays inside box
            const minX = boxRect.left + 1;
            const maxX = boxRect.right - circleWidth - 1;
            const minY = boxRect.top + 1;
            const maxY = boxRect.bottom - circleHeight - 1;

            const constrainedX = Math.max(minX, Math.min(targetX, maxX));
            const constrainedY = Math.max(minY, Math.min(targetY, maxY));

            lastCircle.style.left = `${constrainedX}px`;
            lastCircle.style.top = `${constrainedY}px`;
        }
    });
}

