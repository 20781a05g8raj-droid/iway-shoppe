// ==================== MAIN JS ====================

// Global cart state
let cart = JSON.parse(localStorage.getItem('iwayshoppe_cart') || '[]');

// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    // Hide loader
    setTimeout(() => {
        document.getElementById('loaderScreen').classList.add('hidden');
    }, 1800);

    // Initialize AOS
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80
    });

    // Initialize components
    initHeroSwiper();
    initTestimonialSwiper();
    renderProducts('latestProducts', productsData.latest);
    renderProducts('bestsellerProducts', productsData.bestsellers);
    renderProducts('weekDeals', productsData.weekDeals);
    initCountdown();
    initScrollEffects();
    initFilterTabs();
    updateCartUI();
    initMobileMenu();
    initScrollProgress();
});

// ==================== HERO SWIPER ====================
function initHeroSwiper() {
    const heroSwiper = new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        effect: 'fade',
        fadeEffect: { crossFade: true },
        speed: 1200,
        pagination: {
            el: '.heroSwiper .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.heroSwiper .swiper-button-next',
            prevEl: '.heroSwiper .swiper-button-prev',
        },
    });
}

// ==================== TESTIMONIAL SWIPER ====================
function initTestimonialSwiper() {
    new Swiper('.testimonialSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: { delay: 4000 },
        pagination: {
            el: '.testimonialSwiper .swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

// ==================== PRODUCT CARD RENDERING ====================
function renderProducts(containerId, products) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = products.map((p, idx) => createProductCard(p, idx)).join('');

    // Re-trigger AOS for new elements
    setTimeout(() => AOS.refresh(), 100);
}

function createProductCard(product, index) {
    const stars = generateStars(product.rating);
    const savings = product.originalPrice - product.price;
    const delay = (index % 4) * 100;

    return `
    <div class="product-card" data-category="${product.category}" data-aos="fade-up" data-aos-delay="${delay}" onclick="openQuickView(${product.id})">
        <div class="product-image-wrap">
            <span class="product-badge badge-${product.badge}">${product.badgeText}</span>
            <span class="product-discount">-${product.discount}%</span>
            <img src="${product.image}" alt="${product.title}" class="product-image" loading="lazy">
            <img src="${product.imageAlt}" alt="${product.title}" class="product-image-alt" loading="lazy">
            <div class="product-actions">
                <button class="action-btn" title="Add to Wishlist" onclick="event.stopPropagation(); toggleWishlist(${product.id}, this)">
                    <i class="far fa-heart"></i>
                </button>
                <button class="action-btn" title="Quick View" onclick="event.stopPropagation(); openQuickView(${product.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="action-btn" title="Compare" onclick="event.stopPropagation(); showToast('Added to compare!')">
                    <i class="fas fa-random"></i>
                </button>
            </div>
            <div class="product-quick-add" onclick="event.stopPropagation(); addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> Add to Cart
            </div>
        </div>
        <div class="product-info">
            <div class="product-category">${product.categoryLabel}</div>
            <h3 class="product-title">${product.title}</h3>
            <div class="product-rating">
                <div class="rating-stars">${stars}</div>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <div class="product-price">
                <span class="price-current">₹${product.price.toLocaleString()}</span>
                <span class="price-original">₹${product.originalPrice.toLocaleString()}</span>
                <span class="price-save">Save ₹${savings.toLocaleString()}</span>
            </div>
        </div>
    </div>
    `;
}

function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    for (let i = 0; i < fullStars; i++) stars += '<i class="fas fa-star"></i>';
    if (hasHalf) stars += '<i class="fas fa-star-half-alt"></i>';
    const empty = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < empty; i++) stars += '<i class="far fa-star"></i>';
    return stars;
}

// ==================== CART FUNCTIONS ====================
function getAllProducts() {
    return [...productsData.latest, ...productsData.bestsellers, ...productsData.weekDeals];
}

function addToCart(productId) {
    const all = getAllProducts();
    const product = all.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem('iwayshoppe_cart', JSON.stringify(cart));
    updateCartUI();
    showToast('✅ Added to cart successfully!');
    animateCartBtn();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('iwayshoppe_cart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems();
    showToast('🗑️ Removed from cart');
}

function updateQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    localStorage.setItem('iwayshoppe_cart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
    const countEl = document.getElementById('cartCount');
    const itemCountEl = document.getElementById('cartItemCount');
    if (countEl) countEl.textContent = totalItems;
    if (itemCountEl) itemCountEl.textContent = `(${totalItems})`;
}

function renderCartItems() {
    const cartBody = document.getElementById('cartBody');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotal = document.getElementById('cartTotal');
    if (!cartBody) return;

    if (cart.length === 0) {
        cartBody.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-basket"></i>
                <h4>Your cart is empty</h4>
                <p>Add some products to get started!</p>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    cartBody.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-img">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.title}</div>
                <div class="cart-item-price">₹${(item.price * item.quantity).toLocaleString()}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)"><i class="fas fa-minus"></i></button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)"><i class="fas fa-plus"></i></button>
                    <button class="cart-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, i) => sum + (i.price * i.quantity), 0);
    cartTotal.textContent = `₹${total.toLocaleString()}`;
    cartFooter.style.display = 'block';
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    const isActive = sidebar.classList.contains('active');
    if (isActive) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    } else {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        renderCartItems();
    }
}

function animateCartBtn() {
    const btn = document.querySelector('.cart-icon');
    if (!btn) return;
    btn.style.animation = 'none';
    setTimeout(() => btn.style.animation = 'bounceIn 0.6s ease', 10);
}

// ==================== WISHLIST ====================
function toggleWishlist(productId, btn) {
    const icon = btn.querySelector('i');
    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        btn.style.color = '#ff2e63';
        showToast('❤️ Added to wishlist!');
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        btn.style.color = '';
        showToast('Removed from wishlist');
    }
}

// ==================== QUICK VIEW MODAL ====================
function openQuickView(productId) {
    const all = getAllProducts();
    const product = all.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('quickViewModal');
    const body = document.getElementById('quickViewBody');
    const stars = generateStars(product.rating);

    body.innerHTML = `
        <div class="quick-view-grid">
            <div>
                <img src="${product.image}" alt="${product.title}" class="quick-view-img">
            </div>
            <div class="quick-view-details">
                <div class="product-category" style="color:#ff2e63; font-weight:600;">${product.categoryLabel}</div>
                <h2>${product.title}</h2>
                <div class="product-rating" style="margin: 10px 0;">
                    <div class="rating-stars" style="color:#ffd700">${stars}</div>
                    <span class="rating-count">(${product.reviews} Reviews)</span>
                </div>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    <span class="price-original">₹${product.originalPrice.toLocaleString()}</span>
                    <span class="price-save">${product.discount}% OFF</span>
                </div>
                <p class="quick-view-description">Premium quality product from IwayShoppe. Experience the luxury and comfort like never before. Perfect for everyday use with amazing features.</p>
                <ul class="quick-view-features">
                    ${product.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                </ul>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn btn-secondary" onclick="showToast('🛒 Buying now...');">
                        <i class="fas fa-bolt"></i> Buy Now
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView(e) {
    if (e && e.target.id !== 'quickViewModal') return;
    const modal = document.getElementById('quickViewModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ==================== COUNTDOWN TIMER ====================
function initCountdown() {
    // Set end date to 3 days from now (persistent)
    let endDate = localStorage.getItem('iwayshoppe_flashsale_end');
    if (!endDate || new Date(parseInt(endDate)) < new Date()) {
        endDate = Date.now() + 3 * 24 * 60 * 60 * 1000;
        localStorage.setItem('iwayshoppe_flashsale_end', endDate);
    }
    endDate = parseInt(endDate);

    const update = () => {
        const now = Date.now();
        const diff = endDate - now;
        if (diff <= 0) {
            // Reset
            localStorage.removeItem('iwayshoppe_flashsale_end');
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        const pad = n => String(n).padStart(2, '0');
        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = pad(days);
        if (hoursEl) hoursEl.textContent = pad(hours);
        if (minutesEl) minutesEl.textContent = pad(minutes);
        if (secondsEl) secondsEl.textContent = pad(seconds);
    };

    update();
    setInterval(update, 1000);
}

// ==================== SCROLL EFFECTS ====================
function initScrollEffects() {
    const header = document.getElementById('mainHeader');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Header shadow
        if (scrolled > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top
        if (scrolled > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Back to top click
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

// ==================== SCROLL PROGRESS BAR ====================
function initScrollProgress() {
    const progress = document.createElement('div');
    progress.className = 'scroll-progress';
    document.body.appendChild(progress);

    window.addEventListener('scroll', () => {
        const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        progress.style.width = scrolled + '%';
    });
}

// ==================== FILTER TABS ====================
function initFilterTabs() {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;
            const cards = document.querySelectorAll('#latestProducts .product-card');

            cards.forEach((card, idx) => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = '';
                    card.style.animation = 'fadeInUp 0.5s ease';
                    card.style.animationDelay = (idx * 50) + 'ms';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const nav = document.querySelector('.category-nav');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });
}

// ==================== TOAST NOTIFICATION ====================
function showToast(message) {
    const toast = document.getElementById('toast');
    const msgEl = document.getElementById('toastMessage');
    msgEl.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 3000);
}

// ==================== NEWSLETTER ====================
function subscribeNewsletter(e) {
    e.preventDefault();
    const email = e.target.querySelector('input').value;
    if (email) {
        showToast('🎉 Subscribed! Use code WELCOME10 for 10% OFF');
        e.target.reset();
    }
    return false;
}

// ==================== PARALLAX EFFECT ====================
window.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    shapes.forEach((shape, i) => {
        const speed = (i + 1) * 0.5;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// ==================== 3D TILT EFFECT ON CARDS ====================
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.product-card:hover, .category-card:hover');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
});

document.addEventListener('mouseout', (e) => {
    if (e.target.classList.contains('product-card') || e.target.classList.contains('category-card')) {
        e.target.style.transform = '';
    }
});

// Expose functions globally
window.toggleCart = toggleCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
window.toggleWishlist = toggleWishlist;
window.openQuickView = openQuickView;
window.closeQuickView = closeQuickView;
window.subscribeNewsletter = subscribeNewsletter;
window.showToast = showToast;
