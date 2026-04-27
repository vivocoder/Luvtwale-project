// ================= PRODUCTS =================
const products = [
    { id: 1, name: "Cozy Knit Cardigan Sweater", price: 80, oldPrice: 100, badge: "20% Off", cat: "tops", emoji: "🧥", bg: "#FEEB9D", rating: 5 },
    { id: 2, name: "Sophisticated Swagger Suit", price: 120, oldPrice: 150, badge: "Hot", cat: "jackets", emoji: "👔", bg: "#e8d5ff", rating: 4 },
    { id: 3, name: "Classic Denim Skinny Jeans", price: 65, oldPrice: 85, badge: "Sale", cat: "dresses", emoji: "👖", bg: "#b7d4e8", rating: 5 },
    { id: 4, name: "Athletic Mesh Sports Leggings", price: 45, oldPrice: 60, badge: "New", cat: "tops", emoji: "🩱", bg: "#d5ffe8", rating: 4 },
    { id: 5, name: "Vintage Denim Overalls", price: 90, oldPrice: 110, badge: "Trending", cat: "dresses", emoji: "👗", bg: "#ffe8d5", rating: 5 },
    { id: 6, name: "Satin Wrap Party Blouse", price: 55, oldPrice: 70, badge: "20% Off", cat: "tops", emoji: "👚", bg: "#ffd5e8", rating: 4 },
    { id: 7, name: "Plaid Wool Winter Coat", price: 150, oldPrice: 190, badge: "Premium", cat: "outerwear", emoji: "🧣", bg: "#e8e0b7", rating: 5 },
    { id: 8, name: "Water-Resistant Windbreaker", price: 95, oldPrice: 120, badge: "New", cat: "jackets", emoji: "🧥", bg: "#d5e8ff", rating: 4 },
];

// ================= STATE =================
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let activeFilter = 'all';
let currentProductId = null;

// ================= RENDER PRODUCTS =================
function renderProducts(filter) {
    const grid = document.getElementById('products-grid');

    const filtered = filter === 'all'
        ? products
        : products.filter(p => p.cat === filter);

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-img-wrap">
                <div style="background:${p.bg};height:100%;display:flex;align-items:center;justify-content:center;font-size:70px">
                    ${p.emoji}
                </div>

                <div class="product-actions">
                    <button onclick="openModal(${p.id})">Quick View</button>

                    <div class="product-icon-btns">
                        <div class="product-icon-btn" onclick="wishlistToggle(this)">♡</div>
                        <div class="product-icon-btn" onclick="addToCart(${p.id})">🛒</div>
                    </div>
                </div>

                <span class="product-badge">${p.badge}</span>
            </div>

            <div class="product-info">
                <h5>${p.name}</h5>
                <div class="product-info-row">
                    <div>$${p.price} <del>$${p.oldPrice}</del></div>
                    <div>${'★'.repeat(p.rating)}</div>
                </div>
            </div>
        </div>
    `).join('');
}

renderProducts('all');

// ================= FILTER =================
document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', function () {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        activeFilter = this.dataset.filter;
        renderProducts(activeFilter);
    });
});

// ================= ADD TO CART =================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
}

// ================= SAVE =================
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart(); // important
}

// ================= CART COUNT =================
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cart-count').textContent = count;
}

// ================= RENDER CART =================
function renderCart() {
    const container = document.getElementById('cart-items');

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center">Cart is empty</p>`;
        document.getElementById('cart-total').textContent = '$0.00';
        document.getElementById('cart-header-count').textContent = '(0 items)';
        return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
        total += item.price * item.qty;

        return `
        <div class="cart-item">
            <div style="width:72px;height:80px;border-radius:10px;background:${item.bg};
                display:flex;align-items:center;justify-content:center;font-size:32px">
                ${item.emoji}
            </div>

            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price}</div>

                <div class="cart-item-qty">
                    <div class="qty-btn" onclick="changeQty(${item.id}, -1)">−</div>
                    <span class="qty-num">${item.qty}</span>
                    <div class="qty-btn" onclick="changeQty(${item.id}, 1)">+</div>
                </div>
            </div>

            <span class="remove-item" onclick="removeFromCart(${item.id})">✕</span>
        </div>
        `;
    }).join('');

    document.getElementById('cart-total').textContent = '$' + total.toFixed(2);

    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    document.getElementById('cart-header-count').textContent = `(${count} items)`;
}

// ================= CHANGE QTY =================
function changeQty(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
}

// ================= REMOVE =================
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
}

// ================= MODAL =================
function openModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;

    currentProductId = id;

    document.getElementById('modal-name').textContent = p.name;
    document.getElementById('modal-price').textContent = '$' + p.price;
    document.getElementById('modal-img-wrap').innerHTML = `<div style="font-size:100px">${p.emoji}</div>`;
    document.getElementById('modal-img-wrap').style.background = p.bg;

    document.getElementById('modal-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
}

function addToCartFromModal() {
    if (currentProductId) {
        addToCart(currentProductId);
        closeModal();
    }
}

// ================= CART SIDEBAR =================
function openCart() {
    document.getElementById('cart-sidebar').classList.add('open');
}

function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('open');
}

// ================= WISHLIST =================
function wishlistToggle(el) {
    el.textContent = el.textContent === '♡' ? '♥' : '♡';
    el.style.color = el.textContent === '♥' ? 'red' : '';
}

// ================= SEARCH =================
function openSearch() {
    document.getElementById('search-overlay').classList.add('open');
}

function closeSearch() {
    document.getElementById('search-overlay').classList.remove('open');
}

// ================= MENU =================
function toggleMenu() {
    document.getElementById('mobile-nav').classList.toggle('open');
}

// ================= SCROLL =================
window.addEventListener('scroll', () => {
    const scrollTop = document.getElementById('scroll-top');
    if (scrollTop) {
        scrollTop.classList.toggle('visible', window.scrollY > 400);
    }
});

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================= INIT =================
updateCartCount();
renderCart();