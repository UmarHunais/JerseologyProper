// ===================================
// JERSEOLOGY - Enhanced Main JavaScript File
// With Dynamic Product Loading
// ===================================

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Get URL parameter
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Get current page category
function getCurrentCategory() {
    const path = window.location.pathname;
    if (path.includes('hoodies.html')) return 'hoodies';
    if (path.includes('retro.html')) return 'retro';
    if (path.includes('tracksuits.html')) return 'tracksuits';
    return 'jerseys'; // default for index.html
}

// ===================================
// DOM ELEMENTS
// ===================================

// Navigation
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const cartCount = document.getElementById('cartCount');

// Carousel (only on homepage)
const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');
const indicators = document.querySelectorAll('.indicator');

// Product Grid
const productGrid = document.getElementById('productGrid');

// ===================================
// NAVIGATION FUNCTIONALITY
// ===================================

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        if (hamburger) {
            hamburger.classList.remove('active');
        }
    });
});

// ===================================
// HERO CAROUSEL FUNCTIONALITY
// ===================================

let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const totalSlides = slides.length;

function showSlide(index) {
    // Remove active class from all slides
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Add active class to current slide
    if (slides[index]) {
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }
}

function nextSlideFunc() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlideFunc() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Event listeners for carousel controls
if (prevSlide) {
    prevSlide.addEventListener('click', prevSlideFunc);
}

if (nextSlide) {
    nextSlide.addEventListener('click', nextSlideFunc);
}

// Indicator click events
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
    });
});

// Auto-advance carousel every 6 seconds
if (totalSlides > 0) {
    setInterval(nextSlideFunc, 6000);
}

// ===================================
// PRODUCT GRID FUNCTIONALITY
// ===================================

// Navigate to product page with ID
function viewProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Render products based on category
function renderProducts(category = null) {
    if (!productGrid) return;
    
    // Use productsDatabase if available, otherwise fall back to products array
    let productsToRender = [];
    
    if (typeof productsDatabase !== 'undefined') {
        if (category) {
            productsToRender = getProductsByCategory(category);
        } else {
            productsToRender = productsDatabase.filter(p => p.category === 'jerseys');
        }
    } else if (typeof products !== 'undefined') {
        // Fallback to old products array for backwards compatibility
        productsToRender = products;
    }
    
    if (productsToRender.length === 0) {
        productGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 3rem; color: #999;">No products found in this category.</p>';
        return;
    }
    
    productGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" onclick="viewProduct('${product.id}')">
            <div class="product-image-wrapper">
                <img src="${product.images ? product.images[0] : product.image}" alt="${product.name}" class="product-image">
                <img src="${product.images ? product.images[1] : product.imageHover}" alt="${product.name}" class="product-image-hover">
                ${product.badge ? `<div class="product-badge ${product.badge.toLowerCase()}">${product.badge}</div>` : ''}
            </div>
            <div class="product-info">
                <div class="product-club">${product.club}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-season">${product.season}</div>
                <div class="product-price-wrapper">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="product-price-original">$${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Render products on page load (only if productGrid exists)
if (productGrid) {
    const currentCategory = getCurrentCategory();
    renderProducts(currentCategory);
}

// ===================================
// PRODUCT DETAIL PAGE FUNCTIONALITY
// ===================================

// Load product details dynamically
function loadProductDetails() {
    const productId = getUrlParameter('id');
    
    if (!productId) {
        console.warn('No product ID found in URL');
        return;
    }
    
    // Get product from database
    const product = typeof getProductById !== 'undefined' ? getProductById(productId) : null;
    
    if (!product) {
        console.error('Product not found:', productId);
        return;
    }
    
    // Update page title
    document.title = `${product.name} - Jerseology`;
    
    // Update breadcrumb
    const breadcrumbClub = document.getElementById('productClub');
    if (breadcrumbClub) {
        breadcrumbClub.textContent = product.club;
    }
    
    // Update product title
    const productTitle = document.getElementById('productTitle');
    if (productTitle) {
        productTitle.textContent = `${product.club} ${product.name}`;
    }
    
    // Update price
    const productPrice = document.getElementById('productPrice');
    if (productPrice) {
        productPrice.textContent = `$${product.price.toFixed(2)}`;
    }
    
    const productOriginalPrice = document.getElementById('productOriginalPrice');
    if (productOriginalPrice) {
        if (product.originalPrice) {
            productOriginalPrice.textContent = `$${product.originalPrice.toFixed(2)}`;
            productOriginalPrice.style.display = 'inline';
        } else {
            productOriginalPrice.style.display = 'none';
        }
    }
    
    // Update description
    const productDescription = document.getElementById('productDescription');
    if (productDescription && product.description) {
        productDescription.textContent = product.description;
    }
    
    // Update images
    if (product.images && product.images.length > 0) {
        const mainImage = document.getElementById('mainImage');
        if (mainImage) {
            mainImage.src = product.images[0];
            mainImage.alt = product.name;
        }
        
        // Update thumbnail gallery
        const thumbnailGallery = document.querySelector('.thumbnail-gallery');
        if (thumbnailGallery) {
            thumbnailGallery.innerHTML = product.images.map((img, index) => `
                <img class="thumbnail ${index === 0 ? 'active' : ''}" 
                     src="${img}" 
                     alt="View ${index + 1}">
            `).join('');
            
            // Re-attach thumbnail click handlers
            setupThumbnailGallery();
        }
    }
    
    // Store product info for cart
    window.currentProduct = product;
}

// Thumbnail gallery functionality
function setupThumbnailGallery() {
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');
    
    if (thumbnails.length > 0 && mainImage) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked thumbnail
                thumbnail.classList.add('active');
                
                // Update main image
                mainImage.src = thumbnail.src;
            });
        });
    }
}

// Size selector
const sizeOptions = document.querySelectorAll('.size-option');
let selectedSize = 'L';

sizeOptions.forEach(option => {
    option.addEventListener('click', () => {
        sizeOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        selectedSize = option.dataset.size;
    });
});

// Quantity controls
const decreaseQty = document.getElementById('decreaseQty');
const increaseQty = document.getElementById('increaseQty');
const quantityInput = document.getElementById('quantity');

if (decreaseQty && increaseQty && quantityInput) {
    decreaseQty.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value > 1) {
            quantityInput.value = value - 1;
        }
    });
    
    increaseQty.addEventListener('click', () => {
        let value = parseInt(quantityInput.value);
        if (value < 10) {
            quantityInput.value = value + 1;
        }
    });
}

// ===================================
// SHOPPING CART FUNCTIONALITY
// ===================================

// Initialize cart from localStorage
let cart = JSON.parse(localStorage.getItem('jerseologyCart')) || [];

// Update cart count display
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = count;
    }
}

// Add to cart
const addToCartBtn = document.getElementById('addToCartBtn');
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
        const product = window.currentProduct;
        if (!product) return;
        
        const quantity = parseInt(quantityInput ? quantityInput.value : 1);
        
        const cartItem = {
            id: product.id,
            name: product.name,
            club: product.club,
            price: product.price,
            size: selectedSize,
            quantity: quantity,
            image: product.images ? product.images[0] : product.image
        };
        
        // Check if item already exists in cart
        const existingItemIndex = cart.findIndex(item => 
            item.id === cartItem.id && item.size === cartItem.size
        );
        
        if (existingItemIndex > -1) {
            cart[existingItemIndex].quantity += quantity;
        } else {
            cart.push(cartItem);
        }
        
        // Save to localStorage
        localStorage.setItem('jerseologyCart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Show feedback
        addToCartBtn.textContent = 'Added to Cart!';
        addToCartBtn.style.background = '#28a745';
        
        setTimeout(() => {
            addToCartBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                Add to Cart
            `;
            addToCartBtn.style.background = '';
        }, 2000);
    });
}

// ===================================
// CART PAGE FUNCTIONALITY
// ===================================

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartSummary = document.getElementById('cartSummary');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'flex';
        if (cartSummary) cartSummary.style.display = 'none';
        cartItemsContainer.innerHTML = '';
        return;
    }
    
    if (emptyCart) emptyCart.style.display = 'none';
    if (cartSummary) cartSummary.style.display = 'block';
    
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-title">${item.club} ${item.name}</h3>
                <p class="cart-item-size">Size: ${item.size}</p>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <div class="cart-quantity-controls">
                    <button onclick="updateCartQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${index}, 1)">+</button>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
            <div class="cart-item-total">
                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

function updateCartQuantity(index, change) {
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
        return;
    }
    
    localStorage.setItem('jerseologyCart', JSON.stringify(cart));
    renderCartItems();
    updateCartCount();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('jerseologyCart', JSON.stringify(cart));
    renderCartItems();
    updateCartCount();
}

function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// ===================================
// PAGE INITIALIZATION
// ===================================

// Update cart count on all pages
updateCartCount();

// Load product details if on product page
if (window.location.pathname.includes('product.html')) {
    loadProductDetails();
    setupThumbnailGallery();
}

// Load cart items if on cart page
if (window.location.pathname.includes('cart.html')) {
    renderCartItems();
}
