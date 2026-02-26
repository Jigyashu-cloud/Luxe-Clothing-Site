const MOCK_PRODUCTS = [
    // Men
    { id: 1, name: "Classic Oxford Shirt", price: 45.99, oldPrice: 65.00, category: "Men", rating: 4.5, reviews: 120, image: "https://cdn.fynd.com/v2/falling-surf-7c8bb8/fyprod/wrkr/products/pictures/item/free/original/superdry/M4010953ABZB/0/HG3kunNDer-410457795033_1.jpg", isNew: false, isTrending: true },
    { id: 2, name: "Urban Denim Jacket", price: 89.99, oldPrice: null, category: "Men", rating: 4.8, reviews: 85, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: true, isTrending: true },
    { id: 3, name: "Slim Fit Chinos", price: 39.99, oldPrice: 50.00, category: "Men", rating: 4.2, reviews: 45, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: false, isTrending: false },
    { id: 4, name: "Essential V-Neck Tee", price: 19.99, oldPrice: null, category: "Men", rating: 4.0, reviews: 210, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: false, isTrending: false },

    // Women
    { id: 5, name: "Floral Summer Dress", price: 55.00, oldPrice: 85.00, category: "Women", rating: 4.9, reviews: 340, image: "https://m.media-amazon.com/images/I/81ZR+jA48VL._AC_UY1100_.jpg", isNew: true, isTrending: true },
    { id: 6, name: "High-Waist Jeans", price: 65.99, oldPrice: null, category: "Women", rating: 4.6, reviews: 156, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: false, isTrending: true },
    { id: 7, name: "Silk Blouse", price: 75.00, oldPrice: 110.00, category: "Women", rating: 4.7, reviews: 92, image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: false, isTrending: false },
    { id: 8, name: "Knit Oversized Sweater", price: 49.99, oldPrice: null, category: "Women", rating: 4.4, reviews: 67, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: true, isTrending: false },

    // Kids
    { id: 9, name: "Winter", price: 15.99, oldPrice: 20.00, category: "Kids", rating: 4.5, reviews: 34, image: "https://kidscuddles.com/cdn/shop/files/WhatsApp_Image_2025-10-14_at_2.36.32_AM.jpg?v=1760436657", isNew: false, isTrending: false },
    { id: 10, name: "Barbie dress", price: 34.99, oldPrice: null, category: "Kids", rating: 4.8, reviews: 56, image: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: true, isTrending: true },

    // Accessories
    { id: 11, name: "Classic Leather Watch", price: 120.00, oldPrice: 150.00, category: "Accessories", rating: 4.9, reviews: 412, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: false, isTrending: true },
    { id: 12, name: "Polarized Sunglasses", price: 25.00, oldPrice: null, category: "Accessories", rating: 4.3, reviews: 88, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80", isNew: true, isTrending: false }
];

// --- State Management ---
let cart = JSON.parse(localStorage.getItem('luxe_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('luxe_wishlist')) || [];
let currentFilterCategory = 'All';
let currentMaxPrice = 200;

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Hide global loader
    setTimeout(() => {
        const loader = document.getElementById('global-loader');
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);

        // Show Offer Popup (if not seen recently - mocking this by just showing it)
        setTimeout(() => {
            const popup = document.getElementById('offer-popup');
            const content = document.getElementById('offer-content');
            popup.classList.remove('hidden');
            setTimeout(() => {
                content.classList.remove('scale-95', 'opacity-0');
                content.classList.add('scale-100', 'opacity-100');
            }, 50);
        }, 2000);
    }, 1000);

    // Initialize App
    initHeroSlider();
    startCountdown();
    renderTrendingProducts();
    updateCartBadge();
    updateWishlistBadge();
    generateFilters();

    // Check system theme preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
        document.getElementById('theme-icon').classList.replace('fa-moon', 'fa-sun');
    }
});

// --- Navigation / Routing ---
function navigate(pageId, category = null) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
    // Show target page
    document.getElementById(`page-${pageId}`).classList.add('active');
    window.scrollTo(0, 0);

    // Handle Shop initialization
    if (pageId === 'shop') {
        if (category) {
            currentFilterCategory = category;
        } else {
            currentFilterCategory = 'All';
        }
        generateFilters(); // Re-render filter UI to show active state
        renderShopProducts();
    }

    // Handle Profile Initialization
    if (pageId === 'profile') {
        renderWishlist();
    }
}

// --- UI Interactions ---
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const content = document.getElementById('mobile-menu-content');
    if (menu.classList.contains('hidden')) {
        menu.classList.remove('hidden');
        setTimeout(() => content.classList.remove('-translate-x-full'), 10);
    } else {
        content.classList.add('-translate-x-full');
        setTimeout(() => menu.classList.add('hidden'), 300);
    }
}

function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.theme = 'light';
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        html.classList.add('dark');
        localStorage.theme = 'dark';
        icon.classList.replace('fa-moon', 'fa-sun');
    }
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');

    const bgColor = type === 'success' ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900' : 'bg-red-500 text-white';
    const icon = type === 'success' ? 'fa-check-circle text-brand-500' : 'fa-exclamation-circle';

    toast.className = `flex items-center gap-3 ${bgColor} px-4 py-3 rounded-lg shadow-lg transform transition-all duration-300 translate-y-10 opacity-0 pointer-events-auto`;
    toast.innerHTML = `<i class="fas ${icon}"></i> <span class="text-sm font-medium">${message}</span>`;

    container.appendChild(toast);

    // Animate in
    setTimeout(() => {
        toast.classList.remove('translate-y-10', 'opacity-0');
    }, 10);

    // Animate out
    setTimeout(() => {
        toast.classList.add('translate-y-10', 'opacity-0');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function closeOfferPopup() {
    const popup = document.getElementById('offer-popup');
    const content = document.getElementById('offer-content');
    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => popup.classList.add('hidden'), 300);
}

// --- Hero Slider Logic ---
let currentSlide = 0;
function initHeroSlider() {
    const slides = document.querySelectorAll('.slide-item');
    setInterval(() => nextSlide(), 5000); // Auto slide
}
function showSlide(index) {
    const slides = document.querySelectorAll('.slide-item');
    const dotsContainer = document.getElementById('slider-dots');

    // Reset
    slides.forEach(s => { s.classList.remove('opacity-100', 'z-10'); s.classList.add('opacity-0', 'z-0'); });

    // Update dots
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        slides.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = i === index
                ? 'h-2.5 rounded-full bg-white transition-all w-8'
                : 'w-2.5 h-2.5 rounded-full bg-white/50 transition-all cursor-pointer';
            dot.onclick = () => showSlide(i);
            dotsContainer.appendChild(dot);
        });
    }

    // Show active
    slides[index].classList.remove('opacity-0', 'z-0');
    slides[index].classList.add('opacity-100', 'z-10');
    currentSlide = index;
}
function nextSlide() {
    const slides = document.querySelectorAll('.slide-item');
    showSlide((currentSlide + 1) % slides.length);
}
function prevSlide() {
    const slides = document.querySelectorAll('.slide-item');
    showSlide((currentSlide - 1 + slides.length) % slides.length);
}

// --- Flash Sale Timer ---
function startCountdown() {
    let hours = 12, mins = 45, secs = 30;
    setInterval(() => {
        secs--;
        if (secs < 0) { secs = 59; mins--; }
        if (mins < 0) { mins = 59; hours--; }
        if (hours < 0) hours = 24; // reset for demo

        document.getElementById('timer-hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('timer-mins').innerText = mins.toString().padStart(2, '0');
        document.getElementById('timer-secs').innerText = secs.toString().padStart(2, '0');
    }, 1000);
}

// --- Product Rendering Generators ---
function generateProductCardHTML(product) {
    const isWishlisted = wishlist.includes(product.id);
    const heartClass = isWishlisted ? 'fas text-brand-500' : 'far text-gray-600 dark:text-gray-300';

    let discountHTML = '';
    if (product.oldPrice) {
        const discount = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
        discountHTML = `<span class="absolute top-3 left-3 bg-brand-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">-${discount}%</span>`;
    } else if (product.isNew) {
        discountHTML = `<span class="absolute top-3 left-3 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">NEW</span>`;
    }

    return `
        <div class="group bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent dark:border-gray-700 hover:border-brand-200 flex flex-col h-full">
            <div class="relative aspect-[4/5] overflow-hidden bg-gray-100 dark:bg-gray-900">
                <img src="${product.image}" alt="${product.name}" loading="lazy" class="w-full h-full object-cover img-zoom">
                ${discountHTML}
                <button onclick="toggleWishlist(${product.id}, this)" class="absolute top-3 right-3 w-8 h-8 bg-white/80 dark:bg-gray-900/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-colors z-10">
                    <i class="${heartClass} fa-heart"></i>
                </button>
                
                <!-- Hover Overlay Actions -->
                <div class="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0 flex justify-center">
                    <button onclick="addToCart(${product.id})" class="w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md text-gray-900 dark:text-white font-bold py-2.5 rounded-lg shadow-lg hover:bg-brand-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                        <i class="fas fa-shopping-cart text-sm"></i> Add to Cart
                    </button>
                </div>
            </div>
            <div class="p-4 flex flex-col flex-1">
                <div class="text-xs text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">${product.category}</div>
                <h3 class="font-bold text-sm md:text-base text-gray-900 dark:text-white mb-1 line-clamp-1">${product.name}</h3>
                
                <div class="flex items-center gap-1 mb-2 mt-auto">
                    <i class="fas fa-star text-yellow-400 text-xs"></i>
                    <span class="text-xs font-medium">${product.rating}</span>
                    <span class="text-xs text-gray-400">(${product.reviews})</span>
                </div>
                
                <div class="flex items-center gap-2">
                    <span class="font-bold text-brand-500">$${product.price.toFixed(2)}</span>
                    ${product.oldPrice ? `<span class="text-xs text-gray-400 line-through">$${product.oldPrice.toFixed(2)}</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

function renderTrendingProducts() {
    const grid = document.getElementById('home-product-grid');
    const trending = MOCK_PRODUCTS.filter(p => p.isTrending).slice(0, 4);
    grid.innerHTML = trending.map(p => generateProductCardHTML(p)).join('');
}

// --- Shop Filtering & Sorting ---
function generateFilters() {
    const categories = ['All', 'Men', 'Women', 'Kids', 'Accessories'];
    const container = document.getElementById('filter-categories');

    container.innerHTML = categories.map(cat => `
        <label class="flex items-center cursor-pointer group">
            <input type="radio" name="category" value="${cat}" ${currentFilterCategory === cat ? 'checked' : ''} onchange="setFilterCategory('${cat}')" class="hidden">
            <div class="w-4 h-4 rounded border border-gray-300 dark:border-gray-600 mr-3 flex items-center justify-center ${currentFilterCategory === cat ? 'bg-brand-500 border-brand-500' : 'group-hover:border-brand-500'} transition-colors">
                ${currentFilterCategory === cat ? '<i class="fas fa-check text-white text-[10px]"></i>' : ''}
            </div>
            <span class="text-sm ${currentFilterCategory === cat ? 'font-bold text-brand-500' : 'text-gray-600 dark:text-gray-400 group-hover:text-brand-500'}">${cat}</span>
        </label>
    `).join('');
}

function setFilterCategory(cat) {
    currentFilterCategory = cat;
    generateFilters();
    renderShopProducts();
}

function updatePriceLabel() {
    currentMaxPrice = document.getElementById('price-range').value;
    document.getElementById('price-val-label').innerText = `$${currentMaxPrice}`;
}

function clearFilters() {
    currentFilterCategory = 'All';
    document.getElementById('price-range').value = 200;
    updatePriceLabel();
    generateFilters();
    renderShopProducts();
}

function renderShopProducts() {
    const grid = document.getElementById('shop-product-grid');
    const emptyState = document.getElementById('shop-empty-state');
    const countDisplay = document.getElementById('product-count');
    const sortMethod = document.getElementById('sort-select').value;

    // Filter
    let filtered = MOCK_PRODUCTS.filter(p => {
        const matchCategory = currentFilterCategory === 'All' || p.category === currentFilterCategory;
        const matchPrice = p.price <= currentMaxPrice;
        return matchCategory && matchPrice;
    });

    // Sort
    filtered.sort((a, b) => {
        if (sortMethod === 'price-low') return a.price - b.price;
        if (sortMethod === 'price-high') return b.price - a.price;
        if (sortMethod === 'rating') return b.rating - a.rating;
        return 0; // Newest (default to original array order)
    });

    countDisplay.innerText = filtered.length;

    if (filtered.length === 0) {
        grid.innerHTML = '';
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
    } else {
        emptyState.classList.add('hidden');
        grid.classList.remove('hidden');
        grid.innerHTML = filtered.map(p => generateProductCardHTML(p)).join('');
    }
}

// --- Cart Logic ---
function updateCartBadge() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('#cart-badge'); // Select all (desktop + mobile logic combo)
    badges.forEach(badge => {
        badge.innerText = count;
        if (count > 0) badge.classList.remove('hidden');
        else badge.classList.add('hidden');
    });
    document.getElementById('cart-count-title').innerText = count;
}

function addToCart(productId) {
    const product = MOCK_PRODUCTS.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartBadge();
    showToast(`${product.name} added to cart!`);
    renderCartItems(); // Update UI if drawer is open
}

function changeQuantity(productId, delta) {
    const itemIndex = cart.findIndex(i => i.id === productId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        saveCart();
        updateCartBadge();
        renderCartItems();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartBadge();
    renderCartItems();
    showToast('Item removed from cart');
}

function saveCart() {
    localStorage.setItem('luxe_cart', JSON.stringify(cart));
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const content = document.getElementById('cart-content');
    const overlay = document.getElementById('cart-overlay');

    if (drawer.classList.contains('hidden')) {
        renderCartItems();
        drawer.classList.remove('hidden');
        setTimeout(() => {
            overlay.classList.remove('opacity-0');
            content.classList.remove('translate-x-full');
        }, 10);
    } else {
        overlay.classList.add('opacity-0');
        content.classList.add('translate-x-full');
        setTimeout(() => drawer.classList.add('hidden'), 300);
    }
}

function renderCartItems() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('cart-subtotal');
    const totalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center text-center opacity-50">
                <i class="fas fa-shopping-bag text-6xl mb-4"></i>
                <p class="text-lg font-medium">Your cart is empty</p>
            </div>
        `;
        subtotalEl.innerText = '$0.00';
        totalEl.innerText = '$0.00';
        checkoutBtn.disabled = true;
        return;
    }

    checkoutBtn.disabled = false;
    let subtotal = 0;

    container.innerHTML = cart.map(item => {
        subtotal += item.price * item.quantity;
        return `
            <div class="flex gap-4 bg-white dark:bg-gray-800 p-3 rounded-xl border dark:border-gray-700 shadow-sm relative animate-fadeIn">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover rounded-lg">
                <div class="flex-1 flex flex-col">
                    <h4 class="font-bold text-sm line-clamp-1 pr-6">${item.name}</h4>
                    <p class="text-gray-500 text-xs mb-2">${item.category}</p>
                    <div class="mt-auto flex justify-between items-center">
                        <span class="font-bold text-brand-500">$${item.price.toFixed(2)}</span>
                        <div class="flex items-center border dark:border-gray-600 rounded-lg overflow-hidden bg-gray-50 dark:bg-gray-700">
                            <button onclick="changeQuantity(${item.id}, -1)" class="px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"><i class="fas fa-minus text-[10px]"></i></button>
                            <span class="px-2 text-sm font-medium w-8 text-center">${item.quantity}</span>
                            <button onclick="changeQuantity(${item.id}, 1)" class="px-2 py-1 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"><i class="fas fa-plus text-[10px]"></i></button>
                        </div>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="absolute top-3 right-3 text-gray-400 hover:text-red-500 transition-colors"><i class="fas fa-trash-alt"></i></button>
            </div>
        `;
    }).join('');

    subtotalEl.innerText = `$${subtotal.toFixed(2)}`;
    totalEl.innerText = `$${subtotal.toFixed(2)}`; // Free shipping
    document.getElementById('checkout-final-total').innerText = `$${subtotal.toFixed(2)}`;
}

// --- Wishlist Logic ---
function toggleWishlist(productId, btnElement) {
    const index = wishlist.indexOf(productId);
    const icon = btnElement.querySelector('i');

    if (index > -1) {
        wishlist.splice(index, 1);
        icon.className = 'far fa-heart text-gray-600 dark:text-gray-300';
        showToast('Removed from wishlist');
    } else {
        wishlist.push(productId);
        icon.className = 'fas fa-heart text-brand-500';
        showToast('Added to wishlist!');
        // Little bump animation
        btnElement.classList.add('scale-125');
        setTimeout(() => btnElement.classList.remove('scale-125'), 200);
    }

    localStorage.setItem('luxe_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();

    // Re-render profiles wishlist if on that page
    if (document.getElementById('page-profile').classList.contains('active')) {
        renderWishlist();
    }
}

function updateWishlistBadge() {
    const badge = document.getElementById('wishlist-badge');
    badge.innerText = wishlist.length;
    if (wishlist.length > 0) badge.classList.remove('hidden');
    else badge.classList.add('hidden');
}

// --- Profile Tabs ---
function switchProfileTab(tab) {
    document.getElementById('profile-content-orders').classList.add('hidden');
    document.getElementById('profile-content-wishlist').classList.add('hidden');

    // Reset tab styles (simplistic approach for demo)
    document.getElementById('tab-orders').classList.remove('border-b-2', 'border-brand-500', 'bg-gray-50', 'dark:bg-gray-750');

    if (tab === 'orders') {
        document.getElementById('profile-content-orders').classList.remove('hidden');
        document.getElementById('tab-orders').classList.add('border-b-2', 'border-brand-500', 'bg-gray-50', 'dark:bg-gray-750');
    } else if (tab === 'wishlist') {
        document.getElementById('profile-content-wishlist').classList.remove('hidden');
        renderWishlist();
    }
}

function renderWishlist() {
    const grid = document.getElementById('wishlist-grid');
    const emptyState = document.getElementById('wishlist-empty');

    if (wishlist.length === 0) {
        grid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    grid.classList.remove('hidden');

    const wishlistItems = MOCK_PRODUCTS.filter(p => wishlist.includes(p.id));
    grid.innerHTML = wishlistItems.map(p => generateProductCardHTML(p)).join('');
}


// --- Checkout Flow ---
function startCheckout() {
    toggleCart(); // Close cart drawer

    // Reset modal to step 1
    nextCheckoutStep(1);

    // Show modal
    const modal = document.getElementById('checkout-modal');
    modal.classList.remove('hidden');
}

function closeCheckout() {
    const modal = document.getElementById('checkout-modal');
    modal.classList.add('hidden');
}

function nextCheckoutStep(step) {
    // Hide all steps
    document.getElementById('checkout-step-1').classList.add('hidden');
    document.getElementById('checkout-step-2').classList.add('hidden');
    document.getElementById('checkout-step-3').classList.add('hidden');

    // Show target
    document.getElementById(`checkout-step-${step}`).classList.remove('hidden');

    // Update progress bar
    const progress = document.getElementById('checkout-progress');
    if (step === 1) progress.style.width = '0%';
    if (step === 2) progress.style.width = '50%';
    if (step === 3) progress.style.width = '100%';

    // Update indicators
    document.querySelectorAll('.step-indicator > div').forEach((el, idx) => {
        if (idx < step) {
            el.className = 'w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold text-sm ring-4 ring-white dark:ring-gray-900 transition-colors shadow-md';
        } else {
            el.className = 'w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-500 flex items-center justify-center font-bold text-sm ring-4 ring-white dark:ring-gray-900 transition-colors';
        }
    });
}

function processPayment() {
    const btnText = document.getElementById('pay-btn-text');
    const spinner = document.getElementById('pay-spinner');

    // Fake loading state
    btnText.innerText = 'Processing...';
    spinner.classList.remove('hidden');

    setTimeout(() => {
        btnText.innerText = 'Pay Now';
        spinner.classList.add('hidden');

        // Success actions
        cart = []; // Empty cart
        saveCart();
        updateCartBadge();

        nextCheckoutStep(3); // Show success screen

        // Trigger Confetti (Premium touch)
        fireConfetti();

    }, 2000);
}

function fireConfetti() {
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function () {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
        confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
    }, 250);
}