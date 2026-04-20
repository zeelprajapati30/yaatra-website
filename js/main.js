// js/main.js
const tripsData = [
    { 
        id: 1, 
        name: "Kedarnath Yatra", 
        price: 6999, 
        category: "medium", 
        duration: "5 Days", 
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=600&auto=format", 
        description: "High-altitude Himalayan shrine, mystical Jyotirlinga amidst snow peaks. Includes helicopter option and VIP darshan." 
    },
    { 
        id: 2, 
        name: "Vaishno Devi", 
        price: 4499, 
        category: "low", 
        duration: "3 Days", 
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=600&auto=format", 
        description: "Cave shrine in Trikuta Mountains — the journey of faith and devotion. Includes accommodation and meals." 
    },
    { 
        id: 3, 
        name: "Amarnath Cave", 
        price: 9999, 
        category: "high", 
        duration: "6 Days", 
        image: "https://images.unsplash.com/photo-1624038547105-3443a9b0b216?w=600&auto=format", 
        description: "Ice Shivlingam, annual pilgrimage through stunning Kashmir valleys. Includes pony/yatri service." 
    },
    { 
        id: 4, 
        name: "Rameswaram", 
        price: 5299, 
        category: "medium", 
        duration: "4 Days", 
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600&auto=format", 
        description: "Sacred Ramanathaswamy temple & pristine Pamban bridge views. Includes temple visits." 
    },
    { 
        id: 5, 
        name: "Varanasi Ghats", 
        price: 3799, 
        category: "low", 
        duration: "3 Days", 
        image: "https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=600&auto=format", 
        description: "Spiritual capital of India — Ganga Aarti & timeless divinity. Includes boat ride." 
    },
    { 
        id: 6, 
        name: "Tirupati Balaji", 
        price: 4299, 
        category: "low", 
        duration: "3 Days", 
        image: "https://images.unsplash.com/photo-1632903286882-1bc0a9a34cbf?w=600&auto=format", 
        description: "Venkateswara temple, Seven Hills, ultimate divine destination." 
    }
];

const testimonialsData = [
    { text: "Yaatra made my Kedarnath journey seamless. Everything was perfectly arranged from transport to accommodation. Truly a divine experience!", name: "Rajesh Sharma", location: "Mumbai" },
    { text: "An unforgettable Vaishno Devi experience! The team was very supportive and professional. Jai Mata Di!", name: "Priya Mehta", location: "Delhi" },
    { text: "Best travel experience for my family's Char Dham Yatra. Highly recommended for spiritual travelers.", name: "Anand Kumar", location: "Bangalore" }
];

function renderPopularDestinations() {
    const grid = document.getElementById('popularDestinations');
    if (!grid) return;
    
    const popularTrips = tripsData.slice(0, 6);
    grid.innerHTML = popularTrips.map(trip => `
        <div class="destination-card" onclick="location.href='booking.html'">
            <div class="card-image" style="background-image: url('${trip.image}')"></div>
            <div class="card-content">
                <h3>${trip.name}</h3>
                <p>${trip.description.substring(0, 80)}...</p>
                <div class="price">₹ ${trip.price.toLocaleString()}</div>
                <span class="duration"><i class="far fa-clock"></i> ${trip.duration}</span>
            </div>
        </div>
    `).join('');
}

function renderTestimonials() {
    const slider = document.getElementById('testimonialSlider');
    if (!slider) return;
    
    slider.innerHTML = testimonialsData.map(t => `
        <div class="testimonial-card">
            <i class="fas fa-quote-left"></i>
            <p>"${t.text}"</p>
            <h4>- ${t.name}</h4>
            <span class="location">${t.location}</span>
        </div>
    `).join('');
}

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (toggle && navLinks) {
        toggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }
}

function initMobileMenuClose() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const navLinksContainer = document.querySelector('.nav-links');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768 && navLinksContainer) {
                navLinksContainer.classList.remove('active');
            }
        });
    });
}

function initScrollAnimations() {
    const cards = document.querySelectorAll('.feature-card, .destination-card, .testimonial-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '50px' });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease';
        observer.observe(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderPopularDestinations();
    renderTestimonials();
    initMobileMenu();
    initMobileMenuClose();
    initScrollAnimations();
});