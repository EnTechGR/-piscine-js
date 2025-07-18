/**
 * @file pick-and-click.js
 * @brief Implements a color picker that changes background color based on mouse position
 * and copies the HSL value to the clipboard on click.
 */

/**
 * Initializes the color picker functionality.
 * It sets up event listeners for mouse movement and clicks,
 * and dynamically creates necessary DOM elements if they don't exist.
 */
export function pick() {
    const body = document.body;

    // --- Dynamic Element Creation ---
    // Ensure SVG element exists for the crosshairs
    let svg = document.querySelector('svg');
    if (!svg) {
        svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        document.body.appendChild(svg);
    }

    // Ensure axisX line exists within SVG
    let axisX = document.getElementById('axisX');
    if (!axisX) {
        axisX = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        axisX.setAttribute('id', 'axisX');
        axisX.setAttribute('y1', '0');
        axisX.setAttribute('y2', '100%'); // Extends full height of the viewport
        svg.appendChild(axisX);
    }

    // Ensure axisY line exists within SVG
    let axisY = document.getElementById('axisY');
    if (!axisY) {
        axisY = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        axisY.setAttribute('id', 'axisY');
        axisY.setAttribute('x1', '0');
        axisY.setAttribute('x2', '100%'); // Extends full width of the viewport
        svg.appendChild(axisY);
    }

    // Ensure div for full HSL value exists
    let hslDiv = document.querySelector('.hsl');
    if (!hslDiv) {
        hslDiv = document.createElement('div');
        hslDiv.classList.add('hsl');
        document.body.appendChild(hslDiv);
    }

    // Ensure div for Hue value exists
    let hueDiv = document.querySelector('.hue');
    if (!hueDiv) {
        hueDiv = document.createElement('div');
        hueDiv.classList.add('hue', 'text'); // 'text' class for general styling
        document.body.appendChild(hueDiv);
    }

    // Ensure div for Luminosity value exists
    let luminosityDiv = document.querySelector('.luminosity');
    if (!luminosityDiv) {
        luminosityDiv = document.createElement('div');
        luminosityDiv.classList.add('luminosity', 'text'); // 'text' class for general styling
        document.body.appendChild(luminosityDiv);
    }

    // Position the HSL div in the center.
    // CSS should handle most of this, but adding inline styles for robustness.
    hslDiv.style.position = 'fixed';
    hslDiv.style.top = '50%';
    hslDiv.style.left = '50%';
    hslDiv.style.transform = 'translate(-50%, -50%)';
    hslDiv.style.zIndex = '10'; // Ensure it's above other elements if needed

    // --- Event Listeners ---

    /**
     * Handles mouse movement to update background color and display values.
     * @param {MouseEvent} event - The mousemove event object.
     */
    document.addEventListener('mousemove', (event) => {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // Calculate hue (0-360) based on X position relative to viewport width
        const hue = Math.round((event.clientX / viewportWidth) * 360);
        // Calculate luminosity (0-100) based on Y position relative to viewport height
        const luminosity = Math.round((event.clientY / viewportHeight) * 100);

        // Set body background color using the calculated HSL values
        const hslColor = `hsl(${hue}, 50%, ${luminosity}%)`;
        body.style.background = hslColor;

        // Update the text content of the display divs
        hslDiv.textContent = hslColor;
        hueDiv.textContent = `Hue: ${hue}`;
        luminosityDiv.textContent = `Luminosity: ${luminosity}`;

        // Update the position of the SVG crosshair lines
        axisX.setAttribute('x1', event.clientX);
        axisX.setAttribute('x2', event.clientX);
        axisY.setAttribute('y1', event.clientY);
        axisY.setAttribute('y2', event.clientY);
    });

    /**
     * Handles mouse clicks to copy the current HSL value to the clipboard.
     */
    document.addEventListener('click', () => {
        const textToCopy = hslDiv.textContent; // Get the current HSL value from the display div

        // Create a temporary textarea element to facilitate copying to clipboard
        const tempTextArea = document.createElement('textarea');
        tempTextArea.value = textToCopy;
        // Position off-screen to avoid visual disruption
        tempTextArea.style.position = 'absolute';
        tempTextArea.style.left = '-9999px';
        document.body.appendChild(tempTextArea);

        // Select the text in the textarea and execute the copy command
        tempTextArea.select();
        try {
            document.execCommand('copy');
            // Log success for debugging/feedback (can be replaced with UI notification)
            console.log('HSL value copied to clipboard:', textToCopy);
        } catch (err) {
            // Log error if copying fails
            console.error('Failed to copy text:', err);
        } finally {
            // Clean up: remove the temporary textarea from the DOM
            document.body.removeChild(tempTextArea);
        }
    });
}
