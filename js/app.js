// Main Application JavaScript

// Global variables
let cart = [];
let products = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const menuToggle = document.getElementById('menu-toggle');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
const productsGrid = document.getElementById('products-grid');
const loadMoreBtn = document.getElementById('load-more');
const loadingOverlay = document.getElementById('loading-overlay');

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    showLoading();
    loadProducts();
    setupEventListeners();
    loadCartFromStorage();
    hideLoading();
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    menuToggle.addEventListener('click', toggleMobileMenu);
    
    // Cart functionality
    cartBtn.addEventListener('click', toggleCart);
    closeCart.addEventListener('click', toggleCart);
    
    // Search functionality
    searchBtn.addEventListener('click', toggleSearch);
    document.getElementById('close-search').addEventListener('click', toggleSearch);
    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') toggleSearch();
    });
    
    // Load more products
    loadMoreBtn.addEventListener('click', loadMoreProducts);
    
    // Close modals when clicking outside
    document.addEventListener('click', (e) => {
        if (e.target === searchModal) toggleSearch();
        if (e.target === cartSidebar) toggleCart();
    });
    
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
    
    // Navbar scroll effect
    window.addEventListener('scroll', handleScroll);
}

// Mobile menu functions
function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
}

// Cart functions
function toggleCart() {
    cartSidebar.classList.toggle('active');
    document.body.classList.toggle('cart-open');
}

function updateCartUI() {
    renderCartItems();
    updateCartCount();
    updateCartTotal();
    saveCartToStorage();
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <button class="shop-now-btn" onclick="toggleCart(); scrollToSection('products')">
                    Shop Now
                </button>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
}

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Search functions
function toggleSearch() {
    searchModal.classList.toggle('active');
    document.body.classList.toggle('search-open');
    
    if (searchModal.classList.contains('active')) {
        searchInput.focus();
    } else {
        searchInput.value = '';
        searchResults.innerHTML = '';
    }
}

function handleSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = products.filter(product => 
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
    );
    
    renderSearchResults(results);
}

function renderSearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p>No products found</p>';
        return;
    }
    
    searchResults.innerHTML = results.slice(0, 5).map(product => `
        <div class="search-result-item" onclick="selectProduct(${product.id})">
            <img src="${product.image}" alt="${product.title}">
            <div>
                <h4>${product.title}</h4>
                <p>$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');
}

function selectProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        toggleSearch();
        // Scroll to product or show product details
        scrollToProduct(productId);
    }
}

// Scroll functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

function scrollToProduct(productId) {
    const productElement = document.querySelector(`[data-product-id="${productId}"]`);
    if (productElement) {
        productElement.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Navbar scroll effect
function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
}

// Loading functions
function showLoading() {
    loadingOverlay.classList.add('active');
}

function hideLoading() {
    loadingOverlay.classList.remove('active');
}

// Utility functions
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Error handling
function handleError(error, message = 'An error occurred') {
    console.error(message, error);
    showNotification(message, 'error');
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Initialize notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: var(--radius);
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-info {
        background: var(--primary-color);
    }
    
    .notification-success {
        background: #10b981;
    }
    
    .notification-error {
        background: #ef4444;
    }
    
    .notification-warning {
        background: #f59e0b;
    }
I will now proceed to create the main JavaScript file for the application functionality.

<create_file>
<path>js/app.js</path>
<content>// Main Application JavaScript

// Global variables
let cart = [];
let products = [];
let filteredProducts = [];
let currentPage = 1;
const productsPerPage = 12;

// DOM Elements
const navMenu = document.getElementById('nav-menu');
const menuToggle = document.getElementById('menu-toggle');
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartBtn = document.getElementById('close-cart');
const cartCount = document.getElementById('cart-count');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const loadMoreBtn = document.getElementById('load-more');
const filterButtons = document.querySelectorAll('.filter-btn');
const productsGrid = document.getElementById('products-grid');
const searchBtn = document.getElementById('search-btn');
const searchModal = document.getElementById('search-modal');
const closeSearchBtn = document.getElementById('close-search');
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

// Toggle mobile menu
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Open cart sidebar
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});

// Close cart sidebar
closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// Load products data (simulate fetching from API)
async function loadProducts() {
    try {
        // Simulated product data
        const response = await fetch('js/products.json');
        products = await response.json();
        filteredProducts = products;
        renderProducts();
        updateCartCount();
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

// Render products to the grid
function renderProducts() {
    const start = (currentPage - 1) * productsPerPage;
    const end = start + productsPerPage;
    const productsToShow = filteredProducts.slice(start, end);

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });

    if (end >= filteredProducts.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// Create product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}" loading="lazy">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-category">${product.category}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
        </div>
    `;

    // Add event listener for add to cart button
    const addToCartBtn = card.querySelector('.add-to-cart');
    addToCartBtn.addEventListener('click', () => addToCart(product.id));

    return card;
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }
    updateCartCount();
    renderCartItems();
}

// Render cart items
function renderCartItems() {
    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>Quantity: ${item.quantity}</p>
                <p>Price: $${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button class="remove-item" data-id="${item.id}" aria-label="Remove item">&times;</button>
        `;

        const removeBtn = cartItem.querySelector('.remove-item');
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        cartItemsContainer.appendChild(cartItem);
    });

    cartTotal.textContent = total.toFixed(2);
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

// Update cart count badge
function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.textContent = count;
}

// Load more products on button click
loadMoreBtn.addEventListener('click', () => {
    currentPage++;
    renderProducts();
});

// Filter products by category
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const filter = button.getAttribute('data-filter');
        filterProducts(filter);
    });
});

function filterProducts(category) {
    currentPage = 1;
    productsGrid.innerHTML = '';
    if (category === 'all') {
        filteredProducts = products;
    } else {
        filteredProducts = products.filter(p => p.category === category);
    }
    renderProducts();
}

// Scroll to section helper
function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
        section.scrollIntoView({behavior: 'smooth'});
    }
}

// Search functionality
searchBtn.addEventListener('click', () => {
    searchModal.classList.add('active');
    searchInput.focus();
});

closeSearchBtn.addEventListener('click', () => {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
});

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    const results = products.filter(p => p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query));
    displaySearchResults(results);
});

function displaySearchResults(results) {
    searchResults.innerHTML = '';
    if (results.length === 0) {
        searchResults.innerHTML = '<p>No products found.</p>';
        return;
    }
    results.forEach(product => {
        const resultItem = document.createElement('div');
        resultItem.className = 'search-result-item';
        resultItem.textContent = product.title;
        resultItem.addEventListener('click', () => {
            scrollToProduct(product.id);
            searchModal.classList.remove('active');
            searchInput.value = '';
            searchResults.innerHTML = '';
        });
        searchResults.appendChild(resultItem);
    });
}

function scrollToProduct(productId) {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        const addBtn = card.querySelector('.add-to-cart');
        if (addBtn && addBtn.getAttribute('data-id') == productId) {
            card.scrollIntoView({behavior: 'smooth'});
            card.classList.add('highlight');
            setTimeout(() => card.classList.remove('highlight'), 2000);
        }
    });
}

// Checkout simulation
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty.');
        return;
    }
    alert('Thank you for your purchase!');
    cart = [];
    updateCartCount();
    renderCartItems();
    cartSidebar.classList.remove('active');
}

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});
