# Girls Hostel Location Management System

This project provides a comprehensive location management system for girls hostels across multiple cities in Andhra Pradesh, with integrated Google Maps functionality.

## Features

### 🏢 **Multiple Hostel Locations**
- **Vizag Girls Hostel** - Near Beach Road, MVP Colony
- **Kakinada Girls Hostel** - Near Beach Road, Central Area
- **Gajuwaka Girls Hostel** - Near Steel Plant, Industrial Area

### 🗺️ **Google Maps Integration**
- Individual Google Maps URLs for each building
- Interactive embedded maps on each location page
- Exact coordinates for precise location tracking
- Direct links to Google Maps for navigation

### 🖼️ **Image-Based Location System**
- Each building has its own image gallery
- Click on images to view detailed location information
- Separate location details for each different image
- Responsive image grid layout

### 📍 **Detailed Location Information**
- Exact addresses and coordinates
- Nearest landmarks with distances
- Transportation options
- Contact information for each location

## File Structure

```
├── Index.html                 # Main homepage with location overview
├── vizag.html                # Vizag hostel detailed page
├── kakinada.html             # Kakinada hostel detailed page
├── gajuwaka.html             # Gajuwaka hostel detailed page
├── location-details.js       # JavaScript functionality for locations
├── README-Location-System.md # This documentation file
└── Images/                   # Hostel building images
    ├── vizag builiding.jpeg
    ├── vizag builiding 2.jpeg
    ├── vizag building 3.jpeg
    ├── kakinada building.jpeg
    ├── kakinada building 2.jpeg
    ├── kakinada building 3.jpeg
    ├── kakinada girls hostel.jpeg
    ├── gajuwaka building.jpeg
    ├── gajuwaka building 2.jpeg
    ├── gajuwaka buliding 3.jpeg
    └── Gajuwaka hostel.jpeg
```

## How to Use

### 1. **Main Page (Index.html)**
- View all hostel locations at a glance
- See images of each building
- Access individual location pages
- View interactive map of all locations

### 2. **Individual Location Pages**
- **vizag.html** - Detailed information about Vizag hostel buildings
- **kakinada.html** - Detailed information about Kakinada hostel buildings
- **gajuwaka.html** - Detailed information about Gajuwaka hostel buildings

### 3. **Interactive Features**
- Click on any building image to view detailed location information
- Use Google Maps buttons to open locations in Google Maps
- View embedded maps for each location
- Access transportation and landmark information

## Google Maps Integration

### **Direct Links Format**
```
https://maps.google.com/?q=LATITUDE,LONGITUDE
```

### **Example URLs**
- **Vizag Main Building**: `https://maps.google.com/?q=17.728494,83.31838`
- **Kakinada Main Building**: `https://maps.google.com/?q=16.9602,82.2389`
- **Gajuwaka Main Building**: `https://maps.google.com/?q=17.6800,83.2000`

### **Embedded Maps**
Each location page includes an embedded Google Maps iframe showing the hostel location and surrounding area.

## Location Details Structure

Each building includes:
- **Building Name** - Descriptive name for the building
- **Address** - Complete street address with PIN code
- **Coordinates** - Exact latitude and longitude
- **Nearest Landmarks** - Important nearby places with distances
- **Transportation** - Available transport options
- **Google Maps Link** - Direct link to view on Google Maps

## Customization

### **Adding New Locations**
1. Add new location data to `location-details.js`
2. Create corresponding HTML page
3. Add images to the images folder
4. Update main index page with new location

### **Modifying Coordinates**
Update the coordinates in `location-details.js`:
```javascript
coordinates: { lat: NEW_LATITUDE, lng: NEW_LONGITUDE }
```

### **Adding New Buildings**
Add new building objects to the buildings array:
```javascript
{
    id: "newBuilding",
    name: "New Building Name",
    address: "New Address",
    coordinates: { lat: LAT, lng: LNG },
    landmarks: [...],
    transportation: "Transport info",
    image: "image-file.jpg"
}
```

## Technical Features

### **Responsive Design**
- Mobile-friendly layout
- Adaptive image grids
- Responsive map containers

### **JavaScript Functionality**
- Interactive image clicking
- Dynamic location information display
- Smooth scrolling to location details

### **CSS Styling**
- Modern card-based design
- Hover effects on images
- Consistent color scheme
- Box shadows and rounded corners

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## Dependencies

- **No external libraries required**
- **Pure HTML, CSS, and JavaScript**
- **Google Maps integration via iframe**
- **Responsive design with CSS Grid and Flexbox**

## Contact Information

For technical support or questions about the location system:
- **Email**: sravyabaliji04@gmail.com
- **Phone**: +91-8688493024, +91-8919882131, +91-9177425795

## License

This project is created for educational and hostel management purposes. All rights reserved.

---

**Note**: Make sure all image files are in the correct directory and have the exact filenames specified in the code for proper functionality.
