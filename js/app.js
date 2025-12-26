// --- MOCK DATA (Simulating Database) ---
const mockProducts = [
    {
        id: 1,
        name: "Spicy Mango Pickle (Kacha Amer Achar)",
        ingredients: "Raw Mango, Mustard Oil, Dry Chili",
        price: 350,
        weight: "500g",
        category: "spicy",
        image: "🥭"
    },
    {
        id: 2,
        name: "Sweet Lime Pickle (Mishti Lebu)",
        ingredients: "Lime, Sugar, Cumin, Black Salt",
        price: 300,
        weight: "400g",
        category: "sweet",
        image: "🍋"
    },
    {
        id: 3,
        name: "Garlic Chili Bomb",
        ingredients: "Whole Garlic, Green Chili, Vinegar",
        price: 420,
        weight: "350g",
        category: "spicy",
        image: "🧄"
    },
    {
        id: 4,
        name: "Mixed Vegetable Pickle",
        ingredients: "Carrot, Cauliflower, Turnip, Oil",
        price: 280,
        weight: "500g",
        category: "oil",
        image: "🥕"
    }
];

// --- APP STATE ---
let cart = JSON.parse(localStorage.getItem('pickle_cart')) || [];

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    loadProducts(mockProducts);
    updateCartCount();
});

// --- RENDER FUNCTIONS ---
function loadProducts(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ""; // Clear existing

    if (products.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center;">No pickles found! Try a different search.</p>`;
        return;
    }

    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="card-img">${p.image}</div>
            <div class="card-details">
                <div class="card-title">${p.name}</div>
                <div class="card-meta">${p.weight} • ${p.ingredients.substring(0, 20)}...</div>
                <div class="card-price">৳${p.price}</div>
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// --- SEARCH & FILTER LOGIC ---
function handleSearch(query) {
    const term = query.toLowerCase();
    
    // Simulating AI Search (Basic Keyword Matching for now)
    const filtered = mockProducts.filter(p => 
        p.name.toLowerCase().includes(term) || 
        p.ingredients.toLowerCase().includes(term)
    );
    
    loadProducts(filtered);
}

function filterProducts() {
    // Simple category filter logic
    const sweet = document.getElementById('cat-sweet').checked;
    const spicy = document.getElementById('cat-spicy').checked;
    const oil = document.getElementById('cat-oil').checked;

    // If no filters checked, show all
    if (!sweet && !spicy && !oil) {
        loadProducts(mockProducts);
        return;
    }

    const filtered = mockProducts.filter(p => {
        if (sweet && p.category === 'sweet') return true;
        if (spicy && p.category === 'spicy') return true;
        if (oil && p.category === 'oil') return true;
        return false;
    });

    loadProducts(filtered);
}

// --- CART LOGIC ---
function addToCart(id) {
    const product = mockProducts.find(p => p.id === id);
    
    // Check if item already exists
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    // Save to Local Storage
    localStorage.setItem('pickle_cart', JSON.stringify(cart));
    
    updateCartCount();
    
    // Visual Feedback
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added!";
    btn.style.background = "#333";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = ""; // reset
    }, 1000);
}

function updateCartCount() {
    const count = cart.reduce((acc, item) => acc + item.quantity, 0);
    const badge = document.getElementById('cart-count');
    if(badge) badge.innerText = count;
}

function scrollToShop() {
    document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' });
}

// ... existing code ...

// --- CART PAGE LOGIC ---

function renderCartPage() {
    const container = document.getElementById('cart-items-container');
    const subtotalEl = document.getElementById('subtotal-price');
    const totalEl = document.getElementById('total-price');
    
    // Safety check: ensure we are on the cart page
    if (!container) return; 

    // Get latest cart state
    cart = JSON.parse(localStorage.getItem('pickle_cart')) || [];

    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty. <a href="index.html">Go fill it with pickles!</a></p>';
        subtotalEl.innerText = "৳0.00";
        totalEl.innerText = "৳0.00";
        return;
    }

    container.innerHTML = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const row = document.createElement('div');
        row.className = 'cart-item-row';
        row.innerHTML = `
            <div class="item-img">${item.image}</div>
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">৳${item.price} x ${item.quantity}</div>
            </div>
            <div class="item-controls">
                <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
            </div>
            <div style="font-weight:bold; margin-left:15px;">৳${itemTotal}</div>
            <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
        `;
        container.appendChild(row);
    });

    // Update Summary
    const shipping = 60;
    subtotalEl.innerText = `৳${subtotal}`;
    totalEl.innerText = `৳${subtotal + shipping}`;
}

function updateQty(index, change) {
    cart = JSON.parse(localStorage.getItem('pickle_cart')) || [];
    
    if (cart[index].quantity + change > 0) {
        cart[index].quantity += change;
    }

    localStorage.setItem('pickle_cart', JSON.stringify(cart));
    renderCartPage(); // Re-render table
    updateCartCount(); // Update header badge
}

function removeItem(index) {
    cart = JSON.parse(localStorage.getItem('pickle_cart')) || [];
    cart.splice(index, 1);
    
    localStorage.setItem('pickle_cart', JSON.stringify(cart));
    renderCartPage();
    updateCartCount();
}

function applyCoupon() {
    const code = document.getElementById('coupon-code').value;
    const msg = document.getElementById('coupon-message');
    
    // Mock Coupon Logic
    if (code === "PICKLE10") {
        msg.style.color = "green";
        msg.innerText = "10% Discount Applied!";
        // In a real app, you'd update the total calculation here
    } else {
        msg.style.color = "red";
        msg.innerText = "Invalid Coupon Code";
    }
}

function proceedToCheckout() {
    alert("Proceeding to secure checkout...");
    // Future integration: Redirect to checkout.html
}

// ... existing code ...

// --- AUTHENTICATION LOGIC ---

function toggleAuth(view) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (view === 'register') {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    } else {
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    }
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // TODO: Connect to PHP Backend API
    console.log("Attempting login with:", email);

    // Mock Success
    if(email && password) {
        const mockUser = {
            name: "Pickle Lover",
            email: email,
            token: "mock_jwt_token_123"
        };
        
        localStorage.setItem('pickle_user', JSON.stringify(mockUser));
        alert("Login Successful!");
        window.location.href = "index.html";
    }
}

function handleRegister(e) {
    e.preventDefault();
    // Gather data
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    
    // TODO: Connect to PHP Backend API
    
    // Mock Success
    alert(`Welcome to the family, ${name}! You can now login.`);
    toggleAuth('login');
}

// --- CHECK AUTH STATE ---
// Add this to your DOMContentLoaded event at the top of app.js
/* document.addEventListener('DOMContentLoaded', () => {
       checkLoginStatus(); 
       // ... existing loadProducts() etc
   });
*/

function checkLoginStatus() {
    const user = JSON.parse(localStorage.getItem('pickle_user'));
    const loginBtns = document.querySelectorAll('.login-btn');
    
    if (user) {
        loginBtns.forEach(btn => {
            btn.innerText = "Hi, " + user.name.split(' ')[0]; // Show First Name
            btn.href = "#"; // Eventually link to Dashboard
            btn.style.background = "var(--mustard)";
            btn.style.color = "var(--earth-brown)";
            btn.style.borderColor = "var(--mustard)";
        });
    }
}