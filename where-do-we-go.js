import { places } from './where-do-we-go.data.js';

export function explore() {
    // Sort places from north to south
    places.sort((a, b) => {
        const latA = parseFloat(a.coordinates.split('°')[0]);
        const latB = parseFloat(b.coordinates.split('°')[0]);
        return latB - latA;
    });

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
        // Improved image URL generation:
        // 1. Convert to lowercase.
        // 2. Remove text after the first comma (e.g., ", Spain", ", New Jersey, USA").
        // 3. Replace spaces with hyphens.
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

        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            // Check if the middle of the section is in the middle of the viewport
            if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
                currentPlace = section.dataset;
            }
        });

        if (currentPlace) {
            locationLink.textContent = `${currentPlace.name}\n${currentPlace.coordinates}`;
            locationLink.style.color = currentPlace.color;
            locationLink.href = `http://maps.google.com/maps?q=${encodeURIComponent(currentPlace.coordinates)}`;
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