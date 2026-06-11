
// Notification function
function showNotification(message) {
    const notification = document.getElementById('successNotification');
    const messageElement = document.getElementById('notificationMessage');
    messageElement.textContent = message;
    notification.style.display = 'block';

    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

// Auth setup function
function setupAuth() {
    const authButton = document.getElementById('authButton');
    const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';

    if (userLoggedIn) {
        authButton.innerHTML = 'Logout';
        authButton.style.backgroundColor = 'black';
        authButton.dataset.action = 'logout';
    } else {
        authButton.innerHTML = '<i class="fas fa-user-plus"></i>';
        authButton.style.backgroundColor = 'black';
        authButton.dataset.action = 'auth';
    }
}

// Handle login
function handleLogin() {
    const authFormContainer = document.getElementById('authFormContainer');
    authFormContainer.classList.remove('show');
    localStorage.setItem('userLoggedIn', 'true');
    showNotification('Login Successful');
    setupAuth();
}

// Handle signup
function handleSignup() {
    const authFormContainer = document.getElementById('authFormContainer');
    authFormContainer.classList.remove('show');
    localStorage.setItem('userLoggedIn', 'true');
    showNotification('Signup Successful');
    setupAuth();
}

// Handle logout
function handleLogout() {
    localStorage.setItem('userLoggedIn', 'false');
    showNotification('Logout Successful');
    setupAuth();
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();

    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    const newsletter = document.getElementById('newsletter').checked;

    // Simple validation
    if (!firstName || !lastName || !email || !subject || !message) {
        showNotification('Please fill in all required fields');
        return;
    }

    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';

    // Clear form
    document.getElementById('contactForm').reset();

    // Show notification
    showNotification('Message sent successfully! We\'ll respond within 24 hours.');

    // Hide success message after 5 seconds
    setTimeout(() => {
        successMessage.style.display = 'none';
    }, 5000);

    // In a real application, you would send this data to your server
    console.log('Contact form submitted:', {
        firstName,
        lastName,
        email,
        phone,
        subject,
        message,
        newsletter
    });
}

// Initialize when document loads
document.addEventListener('DOMContentLoaded', function () {
    setupAuth();

    const authButton = document.getElementById('authButton');
    const authFormContainer = document.getElementById('authFormContainer');
    const closeFormButton = document.getElementById('closeFormButton');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const contactForm = document.getElementById('contactForm');

    // Auth button click handler
    authButton.addEventListener('click', () => {
        if (authButton.dataset.action === 'logout') {
            handleLogout();
        } else {
            authFormContainer.classList.add('show');
        }
    });

    // Close form handlers
    closeFormButton.addEventListener('click', () => {
        authFormContainer.classList.remove('show');
    });

    authFormContainer.addEventListener('click', (e) => {
        if (e.target === authFormContainer) {
            authFormContainer.classList.remove('show');
        }
    });

    // Form submission handlers
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleLogin();
    });

    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            showNotification('Passwords do not match');
            return;
        }

        handleSignup();
    });

    // Contact form submission handler
    contactForm.addEventListener('submit', handleContactForm);

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});


// Sample data for cards (in a real app, this would come from a database)
const tripsData = [
    { id: 1, title: "Murree Tour", image: "images/Murree vibes.png", carTime: "4 hours", airTime: "45 minutes", price: 15000 },
    { id: 2, title: "Islamabad Sightseeing", image: "images/Faisal Masjid.png", carTime: "Varies", airTime: "N/A", price: 8000 },
    { id: 3, title: "Karachi City Tour", image: "images/Karachi The City of Light.png", carTime: "Varies", airTime: "N/A", price: 10000 },
    { id: 4, title: "Hunza Valley", image: "images/HUNZA.png", carTime: "14 hours", airTime: "1.5 hours", price: 25000 },
    { id: 5, title: "Swat Valley", image: "images/Swat Valley.png", carTime: "6 hours", airTime: "1 hour", price: 18000 }
];

const hotelsData = [
    { id: 1, title: "Luxury Hotel Islamabad", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 12000, rating: 4.5 },
    { id: 2, title: "Beach Resort Karachi", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 15000, rating: 4.2 },
    { id: 3, title: "Mountain View Murree", image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 8000, rating: 4.0 },
    { id: 4, title: "Business Hotel Lahore", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 10000, rating: 4.3 },
    { id: 5, title: "Heritage Stay Peshawar", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 7000, rating: 4.1 }
];

const transportData = [
    { id: 1, title: "Sedan Car", image: "images/HONDA CIVIC.png", price: 5000, capacity: "4 persons" },
    { id: 2, title: "SUV", image: "images/download.png", price: 8000, capacity: "7 persons" },
    { id: 3, title: "Luxury Van", image: "images/VAN.png", price: 12000, capacity: "12 persons" },
    { id: 4, title: "Motorcycle", image: "images/YAMAHA YBR G.png", price: 2000, capacity: "2 persons" },
    { id: 5, title: "Bus", image: "images/buses in pakistan.png", price: 20000, capacity: "40 persons" }
];

const flightsData = [
    { id: 1, title: "Islamabad to Karachi", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 15000, duration: "2 hours" },
    { id: 2, title: "Lahore to Islamabad", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 10000, duration: "1 hour" },
    { id: 3, title: "Karachi to Lahore", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 12000, duration: "1.5 hours" },
    { id: 4, title: "Islamabad to Dubai", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 45000, duration: "3 hours" },
    { id: 5, title: "Karachi to Istanbul", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", price: 60000, duration: "6 hours" }
];

const packagesData = [
    { id: 1, title: "Northern Pakistan Adventure", image: "images/Time To Time Travel.png", hotel: "Mountain Resort", car: "4x4 SUV", flight: "Round-trip", duration: "10 days", discount: "15% OFF", price: 50000 },
    { id: 2, title: "Beach Holiday Package", image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", hotel: "Beach Resort", car: "Sedan", flight: "One-way", duration: "7 days", discount: "10% OFF", price: 35000 },
    { id: 3, title: "Cultural Heritage Tour", image: "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", hotel: "Heritage Hotel", car: "Luxury Van", flight: "Not included", duration: "5 days", discount: "5% OFF", price: 25000 },
    { id: 4, title: "City Explorer Package", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", hotel: "Business Hotel", car: "Sedan", flight: "Round-trip", duration: "4 days", discount: "8% OFF", price: 30000 },
    { id: 5, title: "Luxury Getaway", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", hotel: "5-Star Hotel", car: "Luxury SUV", flight: "Business Class", duration: "12 days", discount: "20% OFF", price: 80000 },
    { id: 6, title: "Budget Traveler Special", image: "https://images.unsplash.com/photo-1551632811-561732d1e306?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80", hotel: "3-Star Hotel", car: "Economy", flight: "Economy", duration: "6 days", discount: "12% OFF", price: 20000 }
];

// Function to generate card HTML
function generateCard(item, type) {
    let cardHtml = '';

    if (type === 'trip') {
        cardHtml = `
             <div class="col-md-4 col-lg-3 card-item" data-category="trips" data-title="${item.title.toLowerCase()}" data-price="${item.price}">
    <div class="card">
        <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
        <div class="card-body">
            <h5 class="card-title">${item.title}</h5>
            <p class="card-text">
                <small>By Car: ${item.carTime}</small><br>
                <small>By Air: ${item.airTime}</small><br>
                <strong>Price: Rs. ${item.price.toLocaleString()}</strong>
            </p>
            <button class="custom-btn w-100">View Details</button>
        </div>
    </div>
</div>

                `;
    } else if (type === 'hotel') {
        cardHtml = `
        <div class="col-md-4 col-lg-3 card-item" data-category="hotels" data-title="${item.title.toLowerCase()}" data-price="${item.price}">
            <div class="card">
                <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">
                        <div class="rating">${'★'.repeat(Math.floor(item.rating))}${item.rating % 1 ? '⯨' : ''}${'☆'.repeat(5 - Math.ceil(item.rating))}</div>
                        <strong>Price: Rs. ${item.price.toLocaleString()}/night</strong>
                    </p>
                    <button class="custom-btn w-100">Book Now</button>
                </div>
            </div>
        </div>
    `;
    } else if (type === 'transport') {
        cardHtml = `
        <div class="col-md-4 col-lg-3 card-item" data-category="transport" data-title="${item.title.toLowerCase()}" data-price="${item.price}">
            <div class="card">
                <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">
                        <small>Capacity: ${item.capacity}</small><br>
                        <strong>Price: Rs. ${item.price.toLocaleString()}/day</strong>
                    </p>
                    <button class="custom-btn w-100">Rent Now</button>
                </div>
            </div>
        </div>
    `;
    } else if (type === 'flight') {
        cardHtml = `
        <div class="col-md-4 col-lg-3 card-item" data-category="flights" data-title="${item.title.toLowerCase()}" data-price="${item.price}">
            <div class="card">
                <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">
                        <small>Duration: ${item.duration}</small><br>
                        <strong>Price: Rs. ${item.price.toLocaleString()}</strong>
                    </p>
                    <button class="custom-btn w-100">Book Flight</button>
                </div>
            </div>
        </div>
    `;
    } else if (type === 'package') {
        cardHtml = `
        <div class="col-md-6 col-lg-4 card-item" data-category="packages" data-title="${item.title.toLowerCase()}" data-price="${item.price}">
            <div class="card">
                <img src="${item.image}" class="card-img-top" alt="${item.title}" style="height: 200px; object-fit: cover;">
                <div class="card-body">
                    <h5 class="card-title">${item.title} <span class="badge bg-danger">${item.discount}</span></h5>
                    <p class="card-text">
                        <small>Hotel: ${item.hotel}</small><br>
                        <small>Car: ${item.car}</small><br>
                        <small>Flight: ${item.flight}</small><br>
                        <small>Duration: ${item.duration}</small><br>
                        <strong>Price: Rs. ${item.price.toLocaleString()}</strong>
                    </p>
                    <button class="custom-btn w-100">View Package</button>
                </div>
            </div>
        </div>
    `;
    }


    return cardHtml;
}

// Function to populate sections with cards
function populateCards() {
    // Populate trips
    const tripsContainer = document.querySelector('#trips .row');
    tripsData.forEach(trip => {
        tripsContainer.innerHTML += generateCard(trip, 'trip');
    });

    // Populate hotels
    const hotelsContainer = document.querySelector('#hotels .row');
    hotelsData.forEach(hotel => {
        hotelsContainer.innerHTML += generateCard(hotel, 'hotel');
    });

    // Populate transport
    const transportContainer = document.querySelector('#transport .row');
    transportData.forEach(vehicle => {
        transportContainer.innerHTML += generateCard(vehicle, 'transport');
    });

    // Populate flights
    const flightsContainer = document.querySelector('#flights .row');
    flightsData.forEach(flight => {
        flightsContainer.innerHTML += generateCard(flight, 'flight');
    });

    // Populate packages
    const packagesContainer = document.querySelector('#packages .row');
    packagesData.forEach(pkg => {
        packagesContainer.innerHTML += generateCard(pkg, 'package');
    });
}

// Filter and search functionality
function filterCards() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const sortBy = document.getElementById('sortFilter').value;

    // Get all card items
    const allCards = document.querySelectorAll('.card-item');
    let visibleCards = [];
    let visibleCount = 0;

    // First pass: filter by category and search term
    allCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardTitle = card.getAttribute('data-title');
        const cardPrice = parseFloat(card.getAttribute('data-price'));

        // Check if card matches current filters
        const categoryMatch = category === 'all' || cardCategory === category;
        const searchMatch = searchTerm === '' || cardTitle.includes(searchTerm);

        if (categoryMatch && searchMatch) {
            card.classList.remove('card-hidden');
            visibleCards.push({
                element: card,
                title: cardTitle,
                price: cardPrice
            });
            visibleCount++;
        } else {
            card.classList.add('card-hidden');
        }
    });

    // Second pass: sort the visible cards
    if (sortBy !== 'default') {
        visibleCards.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'name-asc':
                    return a.title.localeCompare(b.title);
                case 'name-desc':
                    return b.title.localeCompare(a.title);
                default:
                    return 0;
            }
        });

        // Reorder the cards in the DOM
        visibleCards.forEach(cardObj => {
            const parentSection = cardObj.element.closest('section');
            const row = parentSection.querySelector('.row');
            row.appendChild(cardObj.element);
        });
    }

    // Update results count
    document.getElementById('resultsCount').textContent = `Showing ${visibleCount} results`;
}

// Set up event listeners for filtering
function setupFilterListeners() {
    document.getElementById('searchInput').addEventListener('input', filterCards);
    document.getElementById('categoryFilter').addEventListener('change', filterCards);
    document.getElementById('sortFilter').addEventListener('change', filterCards);
    document.getElementById('clearFilters').addEventListener('click', () => {
        document.getElementById('searchInput').value = '';
        document.getElementById('categoryFilter').value = 'all';
        document.getElementById('sortFilter').value = 'default';
        filterCards();
    });

    // Set up navbar links to filter by category
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = e.target.getAttribute('href').substring(1);
            if (targetId !== 'home') {
                document.getElementById('categoryFilter').value = targetId;
                filterCards();
            }
        });
    });
}

// Custom form and notification handling script
function showNotification(message) {
    const notification = document.getElementById('successNotification');
    const messageElement = document.getElementById('notificationMessage');
    messageElement.textContent = message;
    notification.style.display = 'block';

    // Auto-hide after 3 seconds
    setTimeout(() => {
        notification.style.display = 'none';
    }, 3000);
}

function setupAuth() {
    const authButton = document.getElementById('authButton');
    const userLoggedIn = localStorage.getItem('userLoggedIn') === 'true';

    if (userLoggedIn) {
        authButton.innerHTML = 'Logout';
        authButton.style.backgroundColor = 'black';
        authButton.dataset.action = 'logout';
    } else {
        authButton.innerHTML = '<i class="fas fa-user-plus"></i>';
        authButton.style.backgroundColor = 'black';
        authButton.dataset.action = 'auth';
    }
}

function handleLogin() {
    const authFormContainer = document.getElementById('authFormContainer');
    authFormContainer.classList.remove('show');
    localStorage.setItem('userLoggedIn', 'true');
    showNotification('Login Successful');
    setupAuth();
}

function handleSignup() {
    const authFormContainer = document.getElementById('authFormContainer');
    authFormContainer.classList.remove('show');
    localStorage.setItem('userLoggedIn', 'true');
    showNotification('Signup Successful');
    setupAuth();
}

function handleLogout() {
    localStorage.setItem('userLoggedIn', 'false');
    showNotification('Logout Successful');
    setupAuth();
}

// Add event listeners
document.addEventListener('DOMContentLoaded', function () {
    populateCards();
    setupAuth();
    setupFilterListeners();

    const authButton = document.getElementById('authButton');
    const authFormContainer = document.getElementById('authFormContainer');
    const closeFormButton = document.getElementById('closeFormButton');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    authButton.addEventListener('click', () => {
        if (authButton.dataset.action === 'logout') {
            handleLogout();
        } else {
            authFormContainer.classList.add('show');
        }
    });

    closeFormButton.addEventListener('click', () => {
        authFormContainer.classList.remove('show');
    });

    authFormContainer.addEventListener('click', (e) => {
        if (e.target === authFormContainer) {
            authFormContainer.classList.remove('show');
        }
    });

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleLogin();
    });

    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            return;
        }

        handleSignup();
    });
});