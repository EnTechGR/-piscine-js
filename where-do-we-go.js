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
        // Corrected image URL generation:
        // Standardize names for image file lookup.
        let imageName = place.name.toLowerCase();
        // Specific replacements to match actual file names
        imageName = imageName.replace(/, spain/g, ''); // Cordoba, Spain -> cordoba
        imageName = imageName.replace(/, china/g, ''); // Yuanyang County, China -> yuanyang-county
        imageName = imageName.replace(/, namibia/g, ''); // Namib Desert, Namibia -> namib-desert
        imageName = imageName.replace(/, new-jersey, usa/g, ''); // Newark, New Jersey, USA -> newark
        imageName = imageName.replace(/, japan/g, ''); // Nishinoshima Island, Japan -> nishinoshima-island, Mount Fuji, Japan -> mount-fuji
        imageName = imageName.replace(/, the netherlands/g, ''); // Lisse, The Netherlands -> lisse
        imageName = imageName.replace(/, iran/g, ''); // Shadegan Lagoon, Iran -> shadegan-lagoon
        imageName = imageName.replace(/, morocco/g, ''); // Marrakesh, Morocco -> marrakesh
        imageName = imageName.replace(/, chile/g, ''); // Los Caracoles Pass, Chile -> los-caracoles-pass
        imageName = imageName.replace(/, arizona, usa/g, ''); // Tucson, Arizona, USA -> tucson
        imageName = imageName.replace(/, niger/g, ''); // Arlit, Niger -> arlit
        imageName = imageName.replace(/, nevada, usa/g, ''); // Black Rock Desert, Nevada, USA -> black-rock-desert
        imageName = imageName.replace(/, utah, usa/g, ''); // Moab, Utah, USA -> moab
        imageName = imageName.replace(/, brasil/g, ''); // Rio de Janeiro, Brasil -> rio-de-janeiro
        imageName = imageName.replace(/, texas, usa/g, ''); // Killeen, Texas, USA -> killeen
        imageName = imageName.replace(/, iceland/g, ''); // Skafta River, Iceland -> skafta-river
        imageName = imageName.replace(/, georgia, usa/g, ''); // Atlanta, Georgia, USA -> atlanta
        imageName = imageName.replace(/, california, usa/g, ''); // Georgetown, California, USA -> georgetown


        imageName = imageName.replace(/ /g, '-'); // Replace spaces with hyphens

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
            locationLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(currentPlace.coordinates)}`;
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