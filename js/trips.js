// js/trips.js
const tripsData = [
    { 
        id: 1, 
        name: "Kedarnath Yatra", 
        price: 6999, 
        originalPrice: 8999,
        category: "medium", 
        duration: "5 Days",
        // Direct link to Kedarnath-style Himalayan temple
        image: "C:\\xampp\\htdocs\\yaatra\\kedharnath.jpg", 
        description: "High-altitude Himalayan shrine, mystical Jyotirlinga amidst snow peaks. Includes helicopter option and VIP darshan." 
    },
    { 
        id: 2, 
        name: "Vaishno Devi", 
        price: 4499, 
        originalPrice: 5499,
        category: "low", 
        duration: "3 Days",
        // Trikuta Mountains / Shrine view
        image: "C:\\xampp\\htdocs\\yaatra\\Vaishno-Devi.jpg", 
        description: "Cave shrine in Trikuta Mountains — the journey of faith and devotion. Includes accommodation and meals." 
    },
    { 
        id: 3, 
        name: "Amarnath Cave", 
        price: 9999, 
        originalPrice: 12999,
        category: "high", 
        duration: "6 Days",
        // Snowy Kashmir Valley / Cave route
        image: "C:\\xampp\\htdocs\\yaatra\\amarnath.jpg", 
        description: "Ice Shivlingam, annual pilgrimage through stunning Kashmir valleys. Includes pony/yatri service and helicopter options." 
    },
    { 
        id: 4, 
        name: "Rameswaram", 
        price: 5299, 
        originalPrice: 6299,
        category: "medium", 
        duration: "4 Days",
        // Sea Bridge / South Indian Temple
        image: "C:\\xampp\\htdocs\\yaatra\\rameshwaram.jpg", 
        description: "Sacred Ramanathaswamy temple & pristine Pamban bridge views. Includes temple visits and local sightseeing." 
    },
    { 
        id: 5, 
        name: "Varanasi Ghats", 
        price: 3799, 
        originalPrice: 4799,
        category: "low", 
        duration: "3 Days",
        // Evening Ganga Aarti
        image: "C:\\xampp\\htdocs\\yaatra\\varansi.jpg", 
        description: "Spiritual capital of India — Ganga Aarti & timeless divinity. Includes boat ride and temple visits." 
    },
    { 
        id: 6, 
        name: "Tirupati Balaji", 
        price: 4299, 
        originalPrice: 5499,
        category: "low", 
        duration: "3 Days",
        // South Indian Temple Gopuram
        image: "C:\\xampp\\htdocs\\yaatra\\tirupati.jpg", 
        description: "Venkateswara temple, Seven Hills, ultimate divine destination. Includes special entry darshan and accommodation." 
    },
    { 
        id: 7, 
        name: "Char Dham Yatra", 
        price: 24999, 
        originalPrice: 29999,
        category: "high", 
        duration: "12 Days",
        // Scenic Himalayan Peaks
        image: "C:\\xampp\\htdocs\\yaatra\\chardham.jpg", 
        description: "Complete circuit of Yamunotri, Gangotri, Kedarnath, Badrinath. 12 days complete package with all arrangements." 
    },
    { 
        id: 8, 
        name: "Shirdi Sai Baba", 
        price: 3999, 
        originalPrice: 4999,
        category: "low", 
        duration: "2 Days",
        // Spiritual / Devotional setting
        image: "C:\\xampp\\htdocs\\yaatra\\shirdi.jpg", 
        description: "Visit the holy shrine of Sai Baba in Shirdi. Includes aarti passes, accommodation and meals." 
    }
];

// --- RENDER LOGIC ---
function renderTrips(filteredTrips = tripsData) {
    const grid = document.getElementById('tripsGrid');
    if (!grid) return;
    
    if (filteredTrips.length === 0) {
        grid.innerHTML = '<div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 40px;">🙏 No yatras found. Try adjusting your filters.</div>';
        return;
    }
    
    grid.innerHTML = filteredTrips.map(trip => `
        <div class="trip-card" onclick="selectTrip(${trip.id})" style="border: 1px solid #ddd; border-radius: 12px; overflow: hidden; background: white; transition: 0.3s; cursor: pointer;">
            <div class="card-image" style="height: 180px; overflow: hidden;">
                <img src="${trip.image}" alt="${trip.name}" style="width: 100%; height: 100%; object-fit: cover;">
            </div>
            <div class="card-content" style="padding: 15px;">
                <h3 style="margin: 0 0 10px; font-size: 1.25rem;">${trip.name}</h3>
                <p style="color: #666; font-size: 0.9rem; line-height: 1.4;">${trip.description.substring(0, 85)}...</p>
                <div class="price-container" style="margin: 15px 0 10px;">
                    <span style="font-size: 1.2rem; font-weight: bold; color: #d35400;">₹ ${trip.price.toLocaleString()}</span>
                    <span style="text-decoration: line-through; color: #999; font-size: 0.85rem; margin-left: 8px;">₹ ${trip.originalPrice.toLocaleString()}</span>
                </div>
                <div class="duration" style="font-size: 0.85rem; color: #555;">
                    <i class="far fa-clock"></i> ${trip.duration}
                </div>
            </div>
        </div>
    `).join('');
}

// --- FILTER LOGIC ---
function filterTrips() {
    const searchTerm = document.getElementById('searchTrips')?.value.toLowerCase() || '';
    const priceFilter = document.getElementById('filterPrice')?.value || 'all';
    const durationFilter = document.getElementById('filterDuration')?.value || 'all';
    
    const filtered = tripsData.filter(trip => {
        const matchesSearch = trip.name.toLowerCase().includes(searchTerm);
        
        let matchesPrice = true;
        if (priceFilter === 'low') matchesPrice = trip.price < 5000;
        else if (priceFilter === 'medium') matchesPrice = trip.price >= 5000 && trip.price <= 10000;
        else if (priceFilter === 'high') matchesPrice = trip.price > 10000;
        
        let matchesDuration = true;
        if (durationFilter === 'short') matchesDuration = trip.duration.includes("2") || trip.duration.includes("3");
        else if (durationFilter === 'medium') matchesDuration = trip.duration.includes("4") || trip.duration.includes("5") || trip.duration.includes("6");
        else if (durationFilter === 'long') matchesDuration = trip.duration.includes("12");
        
        return matchesSearch && matchesPrice && matchesDuration;
    });
    
    renderTrips(filtered);
}

// --- SELECTION LOGIC ---
function selectTrip(tripId) {
    const trip = tripsData.find(t => t.id === tripId);
    if (trip) {
        localStorage.setItem('selectedTrip', JSON.stringify(trip));
        window.location.href = 'booking.html';
    }
}

// --- INITIALIZATION ---
function initTripsPage() {
    renderTrips();
    
    const searchInput = document.getElementById('searchTrips');
    const priceSelect = document.getElementById('filterPrice');
    const durationSelect = document.getElementById('filterDuration');
    
    if (searchInput) searchInput.addEventListener('input', filterTrips);
    if (priceSelect) priceSelect.addEventListener('change', filterTrips);
    if (durationSelect) durationSelect.addEventListener('change', filterTrips);
}

window.selectTrip = selectTrip;
document.addEventListener('DOMContentLoaded', initTripsPage);