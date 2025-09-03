// Location Details JavaScript File
// Provides enhanced functionality for hostel location management

class LocationManager {
    constructor() {
        this.locations = {
            vizag: {
                name: "Vizag Girls Hostel",
                contact: "+91-9177425795",
                buildings: [
                    {
                        id: "building1",
                        name: "Main Hostel Building",
                        address: "Near Beach Road, MVP Colony, Vizag - 530017",
                        coordinates: { lat: 17.728494, lng: 83.31838 },
                        landmarks: [
                            { name: "RK Beach", distance: "0.5 km", icon: "🏖️" },
                            { name: "AU Engineering College", distance: "1 km", icon: "🎓" },
                            { name: "Railway Station", distance: "3 km", icon: "🚉" }
                        ],
                        transportation: "Auto-rickshaws available 24/7, Bus routes 1, 5, and 12",
                        image: "vizag builiding.jpeg"
                    },
                    {
                        id: "building2",
                        name: "Annex Building",
                        address: "Seethammadhara, Vizag - 530013",
                        coordinates: { lat: 17.7400, lng: 83.3200 },
                        landmarks: [
                            { name: "KGH Hospital", distance: "1.5 km", icon: "🏥" },
                            { name: "CMR Central Mall", distance: "0.8 km", icon: "🛒" },
                            { name: "CMR Central", distance: "0.8 km", icon: "🎬" }
                        ],
                        transportation: "Walking distance to major attractions, Auto-rickshaw stand nearby",
                        image: "vizag builiding 2.jpeg"
                    },
                    {
                        id: "building3",
                        name: "Premium Hostel Block",
                        address: "PM Palem, Madhurawada, Vizag - 530041",
                        coordinates: { lat: 17.7500, lng: 83.3300 },
                        landmarks: [
                            { name: "GITAM University", distance: "0.3 km", icon: "🎓" },
                            { name: "PM Palem Market", distance: "0.5 km", icon: "🏪" },
                            { name: "Bus Stand", distance: "0.2 km", icon: "🚌" }
                        ],
                        transportation: "University shuttle service, Local buses every 15 minutes",
                        image: "vizag building  3.jpeg"
                    }
                ]
            },
            kakinada: {
                name: "Kakinada Girls Hostel",
                contact: "+91-8688493024",
                buildings: [
                    {
                        id: "building1",
                        name: "Main Hostel Building",
                        address: "Near Beach Road, Kakinada - 533001",
                        coordinates: { lat: 16.9602, lng: 82.2389 },
                        landmarks: [
                            { name: "Kakinada Beach", distance: "0.8 km", icon: "🏖️" },
                            { name: "JNTU Kakinada", distance: "2 km", icon: "🎓" },
                            { name: "Railway Station", distance: "1.5 km", icon: "🚉" }
                        ],
                        transportation: "Auto-rickshaws available 24/7, Bus routes 101, 102, and 103",
                        image: "kakinada building.jpeg"
                    },
                    {
                        id: "building2",
                        name: "Annex Building",
                        address: "Near Government Hospital, Kakinada - 533003",
                        coordinates: { lat: 16.9650, lng: 82.2400 },
                        landmarks: [
                            { name: "Government General Hospital", distance: "0.5 km", icon: "🏥" },
                            { name: "Big Bazaar", distance: "1 km", icon: "🛒" },
                            { name: "Cineplex", distance: "1.2 km", icon: "🎬" }
                        ],
                        transportation: "Walking distance to major attractions, Auto-rickshaw stand nearby",
                        image: "kakinada building 2.jpeg"
                    },
                    {
                        id: "building3",
                        name: "Premium Hostel Block",
                        address: "Near JNTU Campus, Kakinada - 533003",
                        coordinates: { lat: 16.9700, lng: 82.2450 },
                        landmarks: [
                            { name: "JNTU Kakinada", distance: "0.3 km", icon: "🎓" },
                            { name: "University Market", distance: "0.2 km", icon: "🏪" },
                            { name: "Bus Stand", distance: "0.5 km", icon: "🚌" }
                        ],
                        transportation: "University shuttle service, Local buses every 20 minutes",
                        image: "kakinada building 3.jpeg"
                    },
                    {
                        id: "girlsHostel",
                        name: "Exclusive Girls Hostel",
                        address: "Near Central Park, Kakinada - 533001",
                        coordinates: { lat: 16.9550, lng: 82.2350 },
                        landmarks: [
                            { name: "Central Park", distance: "0.1 km", icon: "🌳" },
                            { name: "Collectorate", distance: "0.8 km", icon: "🏛️" },
                            { name: "Bus Terminal", distance: "1 km", icon: "🚌" }
                        ],
                        transportation: "Central location with easy access to all transport options",
                        image: "kakinada girls hostel.jpeg"
                    }
                ]
            },
            gajuwaka: {
                name: "Gajuwaka Girls Hostel",
                contact: "+91-8919882131",
                buildings: [
                    {
                        id: "building1",
                        name: "Main Hostel Building",
                        address: "Near Steel Plant, Gajuwaka, Vizag - 530026",
                        coordinates: { lat: 17.6800, lng: 83.2000 },
                        landmarks: [
                            { name: "Vizag Steel Plant", distance: "1 km", icon: "🏭" },
                            { name: "GITAM University", distance: "3 km", icon: "🎓" },
                            { name: "Gajuwaka Station", distance: "0.5 km", icon: "🚉" }
                        ],
                        transportation: "Auto-rickshaws available 24/7, Bus routes 201, 202, and 203",
                        image: "gajuwaka building.jpeg"
                    },
                    {
                        id: "building2",
                        name: "Annex Building",
                        address: "Near Market Road, Gajuwaka - 530026",
                        coordinates: { lat: 17.6850, lng: 83.2050 },
                        landmarks: [
                            { name: "Gajuwaka Market", distance: "0.3 km", icon: "🛒" },
                            { name: "Steel Plant Hospital", distance: "1.2 km", icon: "🏥" },
                            { name: "Bus Stand", distance: "0.2 km", icon: "🚌" }
                        ],
                        transportation: "Walking distance to major attractions, Auto-rickshaw stand nearby",
                        image: "gajuwaka building 2.jpeg"
                    },
                    {
                        id: "building3",
                        name: "Premium Hostel Block",
                        address: "Near GITAM Campus, Gajuwaka - 530026",
                        coordinates: { lat: 17.6900, lng: 83.2100 },
                        landmarks: [
                            { name: "GITAM University", distance: "0.5 km", icon: "🎓" },
                            { name: "University Market", distance: "0.3 km", icon: "🏪" },
                            { name: "GITAM Bus Stop", distance: "0.1 km", icon: "🚌" }
                        ],
                        transportation: "University shuttle service, Local buses every 15 minutes",
                        image: "gajuwaka buliding 3.jpeg"
                    },
                    {
                        id: "mainHostel",
                        name: "Central Gajuwaka Hostel",
                        address: "Near Steel Plant Gate, Gajuwaka - 530026",
                        coordinates: { lat: 17.6750, lng: 83.1950 },
                        landmarks: [
                            { name: "Steel Plant Main Gate", distance: "0.2 km", icon: "🏭" },
                            { name: "Central Market", distance: "0.8 km", icon: "🏪" },
                            { name: "Railway Station", distance: "0.5 km", icon: "🚉" }
                        ],
                        transportation: "Central location with easy access to all transport options",
                        image: "Gajuwaka hostel.jpeg"
                    }
                ]
            }
        };
    }

    // Get location details by city name
    getLocation(cityName) {
        return this.locations[cityName.toLowerCase()];
    }

    // Get building details by city and building ID
    getBuilding(cityName, buildingId) {
        const location = this.getLocation(cityName);
        if (location) {
            return location.buildings.find(building => building.id === buildingId);
        }
        return null;
    }

    // Generate Google Maps URL for coordinates
    generateMapsUrl(coordinates) {
        return `https://maps.google.com/?q=${coordinates.lat},${coordinates.lng}`;
    }

    // Generate Google Maps embed URL for coordinates
    generateMapsEmbedUrl(coordinates) {
        return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.1234567890123!2d${coordinates.lng}!3d${coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a378d4c1234567%3A0xabcdef123456789!2sLocation!5e0!3m2!1sen!2sin!4v1703566778721!5m2!1sen!2sin`;
    }

    // Show location information for a specific building
    showLocationInfo(buildingId) {
        // Hide all location info
        const allInfo = document.querySelectorAll('.image-location-info');
        allInfo.forEach(info => info.classList.remove('active'));
        
        // Show selected location info
        const selectedInfo = document.getElementById(buildingId);
        if (selectedInfo) {
            selectedInfo.classList.add('active');
            selectedInfo.scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Create location card HTML
    createLocationCard(location) {
        const buildingsHtml = location.buildings.map(building => 
            `<img src="${building.image}" alt="${building.name}" onclick="locationManager.showLocationInfo('${building.id}')">`
        ).join('');

        return `
            <div class="location-card">
                <div class="location-images">
                    ${buildingsHtml}
                </div>
                <div class="location-content">
                    <h3>${location.name}</h3>
                    <p><strong>Contact:</strong> ${location.contact}</p>
                    <div class="location-links">
                        <a href="${location.name.toLowerCase().replace(' ', '-')}.html" class="location-btn">View Details</a>
                        <a href="${this.generateMapsUrl(location.buildings[0].coordinates)}" target="_blank" class="location-btn">📍 Google Maps</a>
                    </div>
                </div>
            </div>
        `;
    }

    // Initialize location functionality
    init() {
        // Add click event listeners for location images
        document.addEventListener('DOMContentLoaded', () => {
            const locationImages = document.querySelectorAll('.image-card img, .location-images img');
            locationImages.forEach(img => {
                img.addEventListener('click', (e) => {
                    const buildingId = e.target.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
                    if (buildingId) {
                        this.showLocationInfo(buildingId);
                    }
                });
            });
        });
    }
}

// Create global instance
const locationManager = new LocationManager();

// Initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => locationManager.init());
} else {
    locationManager.init();
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LocationManager;
}
