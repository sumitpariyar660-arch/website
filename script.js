// ==================== PRODUCT DATABASE ====================
const products = [
    {
        id: 1,
        name: 'Classic Running Pro',
        category: 'sports',
        price: 89.99,
        originalPrice: 129.99,
        rating: 4.5,
        badge: 'New',
        description: 'Lightweight and comfortable running shoes with advanced cushioning technology for maximum performance and stability.',
        sizes: [6, 7, 8, 9, 10, 11, 12, 13]
    },
    {
        id: 2,
        name: 'Urban Street Style',
        category: 'men',
        price: 79.99,
        originalPrice: 119.99,
        rating: 4.3,
        badge: 'Sale',
        description: 'Trendy casual shoes perfect for everyday wear. Combines comfort with modern style for the urban lifestyle.',
        sizes: [7, 8, 9, 10, 11, 12, 13, 14]
    },
    {
        id: 3,
        name: 'Women\'s Elegant Heels',
        category: 'women',
        price: 95.99,
        originalPrice: 159.99,
        rating: 4.7,
        badge: 'Trending',
        description: 'Elegant heels for special occasions. Premium materials with comfortable inner sole for all-day wear.',
        sizes: [5, 6, 7, 8, 9, 10, 11]
    },
    {
        id: 4,
        name: 'Kids Adventure Boots',
        category: 'kids',
        price: 59.99,
        originalPrice: 89.99,
        rating: 4.4,
        badge: 'New',
        description: 'Durable boots designed for active kids. Waterproof and slip-resistant sole for safe outdoor adventures.',
        sizes: [2, 3, 4, 5, 6, 7]
    },
    {
        id: 5,
        name: 'Sport Basketball High',
        category: 'sports',
        price: 119.99,
        originalPrice: 179.99,
        rating: 4.6,
        badge: 'Best',
        description: 'Professional basketball shoes with ankle support and responsive cushioning for quick movements.',
        sizes: [7, 8, 9, 10, 11, 12, 13, 14]
    },
    {
        id: 6,
        name: 'Women\'s Casual Sneaker',
        category: 'women',
        price: 74.99,
        originalPrice: 109.99,
        rating: 4.2,
        badge: 'New',
        description: 'Comfortable everyday sneakers for women. Perfect blend of style and comfort for daily activities.',
        sizes: [5, 6, 7, 8, 9, 10, 11]
    },
    {
        id: 7,
        name: 'Men\'s Formal Oxford',
        category: 'men',
        price: 99.99,
        originalPrice: 149.99,
        rating: 4.5,
        badge: 'Sale',
        description: 'Classic formal shoes for business and special events. Premium leather construction for durability.',
        sizes: [7, 8, 9, 10, 11, 12, 13, 14]
    },
    {
        id: 8,
        name: 'Kids Colorful Play',
        category: 'kids',
        price: 49.99,
        originalPrice: 74.99,
        rating: 4.3,
        badge: 'New',
        description: 'Colorful and fun shoes for kids. Lightweight with excellent grip for safe playtime.',
        sizes: [2, 3, 4, 5, 6, 7, 8]
    },
    {
        id: 9,
        name: 'Premium Outdoor Hiking',
        category: 'sports',
        price: 139.99,
        originalPrice: 199.99,
        rating: 4.8,
        badge: 'Best',
        description: 'Professional hiking boots with waterproof membrane and enhanced traction for mountain adventures.',
        sizes: [6, 7, 8, 9, 10, 11, 12, 13]
    },
    {
        id: 10,
        name: 'Women\'s Running Fast',
        category: 'women',
        price: 99.99,
        originalPrice: 149.99,
        rating: 4.6,
        badge: 'Trending',
        description: 'Lightweight running shoes designed specifically for women. Enhanced flexibility and support.',
        sizes: [5, 6, 7, 8, 9, 10, 11]
    },
    {
        id: 11,
        name: 'Men\'s Canvas Comfort',
        category: 'men',
        price: 64.99,
        originalPrice: 99.99,
        rating: 4.1,
        badge: 'Sale',
        description: 'Relaxed fit canvas shoes perfect for casual outings and leisure activities.',
        sizes: [7, 8, 9, 10, 11, 12, 13, 14]
    },
    {
        id: 12,
        name: 'Kids Soccer Action',
        category: 'kids',
        price: 69.99,
        originalPrice: 109.99,
        rating: 4.4,
        badge: 'New',
        description: 'Soccer shoes with excellent ball control and agility features for young athletes.',
        sizes: [3, 4, 5, 6, 7, 8]
    }
];

// ==================== GLOBAL STATE ====================
const AppState = {
    cart: [],
    currentFilter: 'all',
    selectedSize: null,
    selectedProduct: null,
    currentQuantity: 1,

    // Initialize state
    init() {
        this.loadCart();
        this.setupEventListeners();
        this.displayProducts(products);
        this.updateCartUI();
    },

    // Load cart from localStorage
    loadCart() {
        try {
            const savedCart = localStorage.getItem('stepstyleCart');
            this.cart = savedCart ? JSON.parse(savedCart) : [];
        } catch (error) {
            console.error('Error loading cart:', error);
            this.cart = [];
        }
    },

    // Save cart to localStorage
    saveCart() {
        try {
            localStorage.setItem('stepstyleCart', JSON.stringify(this.cart));
        } catch (error) {
            console.error('Error saving cart:', error);
        }
    },

    // Setup event listeners
    setupEventListeners() {
        document.querySelector('.search-btn').addEventListener('click', toggleSearch);
        document.querySelector('.cart-btn').addEventListener('click', openCart);
        document.getElementById('searchInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });
        window.addEventListener('click', handleOutsideClick);
        document.addEventListener('keydown', handleEscapeKey);
    }
};

// ==================== PRODUCT DISPLAY ====================
function displayProducts(productsToDisplay) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-inbox" style="font-size: 3rem; color: #ddd; margin-bottom: 1rem;"></i>
                <p style="color: #999; font-size: 1.1rem;">No products found. Try adjusting your search or filters.</p>
            </div>
        `;
        return;
    }

    productsToDisplay.forEach((product, index) => {
        const productCard = createProductCard(product);
        productCard.style.animationDelay = `${index * 0.05}s`;
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const discount = calculateDiscount(product.price, product.originalPrice);

    card.innerHTML = `
        <div class="product-image" onclick="openProductModal(${product.id})">
            <span>👟</span>
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <p class="product-category">${formatCategory(product.category)}</p>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-rating">
                ${renderStars(product.rating)}
                <span>(${product.rating})</span>
            </div>
            <div class="product-price">
                <span class="price">$${product.price.toFixed(2)}</span>
                <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                <span style="color: #FF6B6B; font-weight: 700; font-size: 0.9rem;">-${discount}%</span>
            </div>
            <div class="product-actions">
                <button onclick="quickAddToCart(${product.id})" class="btn-add">
                    <i class="fas fa-shopping-cart"></i> Add
                </button>
                <button onclick="openProductModal(${product.id})" class="btn-details">
                    <i class="fas fa-info-circle"></i> Details
                </button>
            </div>
        </div>
    `;

    return card;
}

function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let starsHTML = '';

    for (let i = 0; i < fullStars; i++) {
        starsHTML += '<i class="fas fa-star"></i>';
    }

    if (hasHalfStar) {
        starsHTML += '<i class="fas fa-star-half-alt"></i>';
    }

    return starsHTML;
}

function calculateDiscount(price, originalPrice) {
    return Math.round(((originalPrice - price) / originalPrice) * 100);
}

function formatCategory(category) {
    const categories = {
        'men': "Men's",
        'women': "Women's",
        'kids': "Kids'",
        'sports': 'Sports'
    };
    return categories[category] || category;
}

// ==================== FILTER & SEARCH ====================
function filterProducts(category) {
    AppState.currentFilter = category;

    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter and display
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }

    // Scroll to products
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    searchBar.classList.toggle('active');

    if (searchBar.classList.contains('active')) {
        setTimeout(() => {
            document.getElementById('searchInput').focus();
        }, 100);
    }
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();

    if (!searchTerm) {
        displayProducts(products);
        return;
    }

    const filtered = products.filter(p => {
        const searchableText = `${p.name} ${p.category} ${p.description}`.toLowerCase();
        return searchableText.includes(searchTerm);
    });

    displayProducts(filtered);
    document.getElementById('searchBar').classList.remove('active');
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ==================== PRODUCT MODAL ====================
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    AppState.selectedProduct = product;
    AppState.selectedSize = null;
    AppState.currentQuantity = 1;

    // Update modal content
    document.getElementById('modalImage').src = '';
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalCategory').textContent = formatCategory(product.category);
    document.getElementById('modalPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('modalOriginalPrice').textContent = `$${product.originalPrice.toFixed(2)}`;
    document.getElementById('modalDescription').textContent = product.description;
    document.getElementById('quantity').value = 1;

    // Create size buttons
    const sizesContainer = document.getElementById('sizesContainer');
    sizesContainer.innerHTML = '';
    product.sizes.forEach(size => {
        const btn = document.createElement('button');
        btn.className = 'size-btn';
        btn.textContent = size;
        btn.onclick = (e) => selectSize(size, btn);
        sizesContainer.appendChild(btn);
    });

    // Show modal
    document.getElementById('productModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('productModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    AppState.selectedProduct = null;
    AppState.selectedSize = null;
}

function selectSize(size, element) {
    AppState.selectedSize = size;

    // Remove active class from all buttons
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    element.classList.add('active');
}

// ==================== QUANTITY CONTROL ====================
function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    quantityInput.value = parseInt(quantityInput.value) + 1;
    AppState.currentQuantity = parseInt(quantityInput.value);
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    const currentValue = parseInt(quantityInput.value);

    if (currentValue > 1) {
        quantityInput.value = currentValue - 1;
        AppState.currentQuantity = currentValue - 1;
    }
}

// ==================== CART OPERATIONS ====================
function addToCart() {
    if (!AppState.selectedProduct) {
        showNotification('Product not found', 'error');
        return;
    }

    if (!AppState.selectedSize) {
        showNotification('Please select a size', 'warning');
        return;
    }

    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    const cartItem = {
        id: AppState.selectedProduct.id,
        name: AppState.selectedProduct.name,
        price: AppState.selectedProduct.price,
        size: AppState.selectedSize,
        quantity: quantity,
        timestamp: Date.now()
    };

    // Check if item already in cart
    const existingItemIndex = AppState.cart.findIndex(
        item => item.id === cartItem.id && item.size === cartItem.size
    );

    if (existingItemIndex !== -1) {
        AppState.cart[existingItemIndex].quantity += quantity;
    } else {
        AppState.cart.push(cartItem);
    }

    AppState.saveCart();
    updateCartUI();
    closeModal();
    showNotification(`${AppState.selectedProduct.name} added to cart!`, 'success');
}

function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Use first available size
    const defaultSize = product.sizes[0];

    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        size: defaultSize,
        quantity: 1,
        timestamp: Date.now()
    };

    const existingItemIndex = AppState.cart.findIndex(
        item => item.id === cartItem.id && item.size === cartItem.size
    );

    if (existingItemIndex !== -1) {
        AppState.cart[existingItemIndex].quantity += 1;
    } else {
        AppState.cart.push(cartItem);
    }

    AppState.saveCart();
    updateCartUI();
    showNotification(`${product.name} added to cart!`, 'success');
}

function removeFromCart(index) {
    const removedItem = AppState.cart[index];
    AppState.cart.splice(index, 1);
    AppState.saveCart();
    updateCartUI();
    renderCartItems();
    showNotification(`${removedItem.name} removed from cart`, 'info');
}

function updateCartUI() {
    const totalItems = AppState.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.querySelector('.cart-count');
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
}

function renderCartItems() {
    const cartItems = document.getElementById('cartItems');

    if (AppState.cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <small>Add some shoes to get started!</small>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = AppState.cart.map((item, index) => `
        <div class="cart-item" data-index="${index}">
            <div class="cart-item-image">👟</div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-size">Size: ${item.size}</div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <div style="font-size: 0.9rem; color: #999;">Quantity: ${item.quantity}</div>
            </div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})" title="Remove item">
                <i class="fas fa-trash-alt"></i>
            </button>
        </div>
    `).join('');
}

function updateCartSummary() {
    const subtotal = AppState.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 10;
    const total = subtotal + shipping;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;

    return { subtotal, shipping, total };
}

function openCart() {
    renderCartItems();
    updateCartSummary();
    document.getElementById('cartModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function checkout() {
    if (AppState.cart.length === 0) {
        showNotification('Your cart is empty!', 'warning');
        return;
    }

    const { subtotal, shipping, total } = updateCartSummary();

    const orderSummary = `
╔════════════════════════════════════╗
║         ORDER SUMMARY              ║
╠════════════════════════════════════╣
║ Items: ${AppState.cart.length}
║ Subtotal: $${subtotal.toFixed(2)}
║ Shipping: ${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}
║ ─────────────────────────────────  ║
║ Total: $${total.toFixed(2)}
╠════════════════════════════════════╣
║ Thank you for your purchase!       ║
║ This is a demo website.            ║
╚════════════════════════════════════╝
    `;

    alert(orderSummary);

    // Clear cart
    AppState.cart = [];
    AppState.saveCart();
    updateCartUI();
    closeCart();
    showNotification('Order placed successfully!', 'success');
}

// ==================== NEWSLETTER ====================
function subscribeNewsletter(event) {
    event.preventDefault();

    const email = event.target.querySelector('input[type="email"]').value.trim();

    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'warning');
        return;
    }

    showNotification(`✓ Successfully subscribed with ${email}!`, 'success');
    event.target.reset();
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ==================== NOTIFICATIONS ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
        max-width: 300px;
        word-wrap: break-word;
    `;

    // Set colors based on notification type
    const colors = {
        success: { bg: '#27AE60', color: '#fff' },
        error: { bg: '#E74C3C', color: '#fff' },
        warning: { bg: '#F39C12', color: '#fff' },
        info: { bg: '#4ECDC4', color: '#fff' }
    };

    const colorScheme = colors[type] || colors.info;
    notification.style.backgroundColor = colorScheme.bg;
    notification.style.color = colorScheme.color;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Auto remove
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3500);
}

// ==================== MOBILE MENU ====================
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');

    if (!navMenu.style.display || navMenu.style.display === 'none') {
        navMenu.style.display = 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '60px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.flexDirection = 'column';
        navMenu.style.background = 'white';
        navMenu.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        navMenu.style.zIndex = '99';
        navMenu.style.padding = '1rem 0';
    } else {
        navMenu.style.display = 'none';
    }
}

// ==================== EVENT HANDLERS ====================
function handleOutsideClick(event) {
    const modal = document.getElementById('productModal');
    const cartModal = document.getElementById('cartModal');

    if (event.target === modal) {
        closeModal();
    }

    if (event.target === cartModal) {
        closeCart();
    }
}

function handleEscapeKey(event) {
    if (event.key === 'Escape') {
        closeModal();
        closeCart();
        document.getElementById('searchBar').classList.remove('active');
    }
}

// ==================== UTILITY FUNCTIONS ====================
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== ANIMATIONS ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    AppState.init();

    // Set up newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', subscribeNewsletter);
    }

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu.style.display === 'flex') {
                navMenu.style.display = 'none';
            }
        });
    });
});

// ==================== EXPORT FOR DEBUGGING ====================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AppState,
        products,
        displayProducts,
        filterProducts,
        openProductModal,
        closeModal,
        addToCart,
        removeFromCart,
        checkout
    };
}
