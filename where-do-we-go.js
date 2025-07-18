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
        // Replace commas and spaces with hyphens, and convert to lowercase.
        // Then specifically handle the case for 'Skafta River, Iceland' to 'skafta-river.jpg'
        // and 'Lisse, The Netherlands' to 'lisse.jpg' if needed based on the provided list.
        let imageName = place.name.toLowerCase().replace(/, /g, '-').replace(/ /g, '-');
        if (imageName.includes('skafta-river')) { // Specific fix for Skafta River
            imageName = 'skafta-river';
        } else if (imageName.includes('lisse--the-netherlands')) { // Specific fix for Lisse, The Netherlands
            imageName = 'lisse';
        } else if (imageName.includes('los-caracoles-pass--chile')) {
            imageName = 'los-caracoles-pass';
        } else if (imageName.includes('nishinoshima-island--japan')) {
            imageName = 'nishinoshima-island';
        } else if (imageName.includes('black-rock-desert--nevada--usa')) {
            imageName = 'black-rock-desert';
        } else if (imageName.includes('mount-fuji--japan')) {
            imageName = 'mount-fuji';
        } else if (imageName.includes('moab--utah--usa')) {
            imageName = 'moab';
        } else if (imageName.includes('rio-de-janeiro--brasil')) {
            imageName = 'rio-de-janeiro';
        } else if (imageName.includes('killeen--texas--usa')) {
            imageName = 'killeen';
        } else if (imageName.includes('almeria--spain')) {
            imageName = 'almeria';
        } else if (imageName.includes('atlanta--georgia--usa')) {
            imageName = 'atlanta';
        } else if (imageName.includes('georgetown-- California--usa')) {
            imageName = 'georgetown';
        } else if (imageName.includes('yuanyang-county--china')) {
            imageName = 'yuanyang-county';
        } else if (imageName.includes('namib-desert--namibia')) {
            imageName = 'namib-desert';
        } else if (imageName.includes('newark--new-jersey--usa')) {
            imageName = 'newark';
        } else if (imageName.includes('qinhuangdao--china')) {
            imageName = 'qinhuangdao';
        } else if (imageName.includes('marrakesh--morocco')) {
            imageName = 'marrakesh';
        } else if (imageName.includes('tucson--arizona--usa')) {
            imageName = 'tucson';
        } else if (imageName.includes('arlit--niger')) {
            imageName = 'arlit';
        } else if (imageName.includes('shadegan-lagoon--iran')) {
            imageName = 'shadegan-lagoon';
        }
        else if (imageName.includes('cordoba--spain')) {
            imageName = 'cordoba';
        }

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