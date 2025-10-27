// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// Initialize Glide Carousel
new Glide('.glide', {
    type: 'carousel',
    startAt: 0,
    perView: 3,
    gap: 30,
    autoplay: 4000,
    hoverpause: true,
    breakpoints: {
        1024: {
            perView: 2
        },
        768: {
            perView: 1
        }
    }
}).mount();

// Initialize Granim.js for animated gradient
var granimInstance = new Granim({
    element: '#gradient-canvas',
    direction: 'left-right',
    isPausedWhenNotInView: true,
    states: {
        "default-state": {
            gradients: [
                ['#0077be', '#00a8e8'],
                ['#00a8e8', '#007ea7'],
                ['#007ea7', '#003459'],
                ['#003459', '#0077be']
            ],
            transitionSpeed: 5000
        }
    }
});

// Initialize Leaflet Map
var map = L.map('map').setView([0, 100], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 18
}).addTo(map);

// Add markers for destinations
var destinations = [
    { name: 'Maldives', coords: [3.2028, 73.2207], price: '$2,499' },
    { name: 'Bali, Indonesia', coords: [-8.3405, 115.0920], price: '$1,799' },
    { name: 'Seychelles', coords: [-4.6796, 55.4920], price: '$3,299' },
    { name: 'Bora Bora', coords: [-16.5004, -151.7415], price: '$4,199' },
    { name: 'Santorini, Greece', coords: [36.3932, 25.4615], price: '$2,199' }
];

destinations.forEach(function (dest) {
    var marker = L.marker(dest.coords).addTo(map);
    marker.bindPopup('<b>' + dest.name + '</b><br>From ' + dest.price + '/person');
});

// Smooth scroll for CTA button
document.querySelector('.cta-button').addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector('#destinations').scrollIntoView({
        behavior: 'smooth'
    });
});
