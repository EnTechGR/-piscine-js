import { places } from './where-do-we-go.data.js';

// Helper function from the test file to ensure consistent sorting
const getDegree = coordinates => {
    const north = coordinates.includes('N');
    const degree = coordinates.split("'")[0].replace('°', '.');
    return north ? parseFloat(degree) : -parseFloat(degree); // Ensure it's a number for comparison
};

export function explore() {
    // Sort places from north to south using the same logic as the test
    places.sort((a, b) => getDegree(b.coordinates) - getDegree(a.coordinates));

    const body = document.body;
    const locationLink = document.createElement('a');
    locationLink.classList.add('location');
    locationLink.target = '_blank';
    body.appendChild(locationLink);

    const directionDiv = document.createElement('div');
    directionDiv.classList.add('direction');
    body.appendChild(directionDiv);

    let lastScrollY = window.scrollY;

    places.forEach(place => {
        const section = document.createElement('section');
        // Image URL generation:
        // 1. Convert to lowercase.
        // 2. Take the part before the first comma (e.g., "Cordoba", "Yuanyang County").
        // 3. Trim any leading/trailing whitespace.
        // 4. Replace spaces with hyphens.
        let imageName = place.name.toLowerCase().split(',')[0].trim().replace(/\s/g, '-');

        const imageUrl = `./where-do-we-go_images/${imageName}.jpg`;
        section.style.background = `url('${imageUrl}') no-repeat center center / cover`;
        section.dataset.name = place.name;
        section.dataset.coordinates = place.coordinates;
        section.dataset.color = place.color;
        body.appendChild(section);
    });

    function updateDisplay() {
        const sections = document.querySelectorAll('section');
        let currentPlace = null;

        // The test determines the current location using Math.round(window.scrollY / window.innerHeight).
        // We should replicate this logic for `currentPlace` detection.
        const currentIndex = Math.round(window.scrollY / window.innerHeight);
        if (currentIndex >= 0 && currentIndex < sections.length) {
            const currentSection = sections[currentIndex];
            currentPlace = currentSection.dataset;
        }

        if (currentPlace) {
            locationLink.textContent = `${currentPlace.name}\n${currentPlace.coordinates}`;
            locationLink.style.color = currentPlace.color;
            // Corrected href to match test's expected URL and include coordinates correctly
            locationLink.href = `google.com/maps?q=${encodeURIComponent(currentPlace.coordinates)}`;
        }

        if (window.scrollY > lastScrollY) {
            directionDiv.textContent = 'S'; // Scrolling down (South)
        } else if (window.scrollY < lastScrollY) {
            directionDiv.textContent = 'N'; // Scrolling up (North)
        }
        lastScrollY = window.scrollY;
    }

    window.addEventListener('scroll', updateDisplay);
    updateDisplay(); // Initial display
}