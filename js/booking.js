// js/booking.js
const tripsData = [
    { id: 1, name: "Kedarnath Yatra", price: 6999 },
    { id: 2, name: "Vaishno Devi", price: 4499 },
    { id: 3, name: "Amarnath Cave", price: 9999 },
    { id: 4, name: "Rameswaram", price: 5299 },
    { id: 5, name: "Varanasi Ghats", price: 3799 },
    { id: 6, name: "Tirupati Balaji", price: 4299 },
    { id: 7, name: "Char Dham Yatra", price: 24999 },
    { id: 8, name: "Shirdi Sai Baba", price: 3999 }
];

function populateTripSelect() {
    const select = document.getElementById('tripSelect');
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Select a destination --</option>' + 
        tripsData.map(trip => `<option value="${trip.id}">${trip.name} (₹${trip.price.toLocaleString()})</option>`).join('');
    
    // Check if a trip was selected from trips page
    const savedTrip = localStorage.getItem('selectedTrip');
    if (savedTrip) {
        const trip = JSON.parse(savedTrip);
        select.value = trip.id;
        localStorage.removeItem('selectedTrip');
    }
}

function saveBooking(bookingData) {
    let bookings = JSON.parse(localStorage.getItem('yaatraBookings') || '[]');
    bookings.push(bookingData);
    localStorage.setItem('yaatraBookings', JSON.stringify(bookings));
}

function handleBookingSubmit(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName')?.value;
    const email = document.getElementById('email')?.value;
    const phone = document.getElementById('phone')?.value;
    const tripId = document.getElementById('tripSelect')?.value;
    const travelers = document.getElementById('travelers')?.value;
    const startDate = document.getElementById('startDate')?.value;
    const specialRequests = document.getElementById('specialRequests')?.value;
    
    if (!fullName || !email || !phone || !tripId || !startDate) {
        showMessage('Please fill all required fields', 'error');
        return;
    }
    
    const selectedTrip = tripsData.find(t => t.id == tripId);
    if (!selectedTrip) {
        showMessage('Please select a valid yatra', 'error');
        return;
    }
    
    const totalAmount = selectedTrip.price * parseInt(travelers);
    const bookingRef = 'YT' + Date.now() + Math.floor(Math.random() * 1000);
    
    const bookingData = {
        bookingRef,
        fullName,
        email,
        phone,
        tripName: selectedTrip.name,
        travelers: parseInt(travelers),
        startDate,
        totalAmount,
        specialRequests: specialRequests || '',
        bookingDate: new Date().toISOString()
    };
    
    saveBooking(bookingData);
    
    showMessage(`
        ✅ Booking Confirmed!<br>
        Booking Reference: <strong>${bookingRef}</strong><br>
        Yatra: ${selectedTrip.name}<br>
        Total Amount: ₹${totalAmount.toLocaleString()}<br>
        We will contact you within 24 hours.
    `, 'success');
    
    document.getElementById('bookingForm')?.reset();
}

function showMessage(message, type) {
    const msgDiv = document.getElementById('bookingMessage');
    if (msgDiv) {
        msgDiv.innerHTML = message;
        msgDiv.className = `booking-message ${type === 'success' ? 'success-message' : 'error-message'}`;
        setTimeout(() => {
            msgDiv.innerHTML = '';
            msgDiv.className = 'booking-message';
        }, 8000);
    }
}

function initBookingPage() {
    populateTripSelect();
    const form = document.getElementById('bookingForm');
    if (form) form.addEventListener('submit', handleBookingSubmit);
}

document.addEventListener('DOMContentLoaded', initBookingPage);