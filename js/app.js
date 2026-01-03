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

// ... existing code ...

// --- ORDER PAGE LOGIC ---

function loadUserOrder() {
    // 1. Mock Data reflecting the ER Diagram
    // "Relation between user_account and order is 1:1" -> So we fetch a SINGLE object
    const mockOrder = {
        order_id: 10045,
        status: "shipped", // Options: pending, shipped, delivered
        total_amount: 1450.00,
        order_date: "2025-01-02 14:30:00",
        payment_method: "Bkash",
        
        // Relation: Coupon (Attributes + Discount Amount)
        coupon_applied: {
            coupon_id: 55,
            code: "PICKLELOVER",
            discount_type: "percentage",
            status: "active",
            validity: "2025-01-01 to 2025-02-01",
            min_purchase: 1000,
            discount_amount: 150.00 // The specific relation attribute
        },

        // Relation: 1:M Order Items
        items: [
            {
                order_item_id: 1,
                name: "Spicy Mango Pickle",
                quantity: 2,
                price_at_purchase: 350.00
            },
            {
                order_item_id: 2,
                name: "Garlic Chili Bomb",
                quantity: 1,
                price_at_purchase: 420.00
            },
            {
                order_item_id: 3,
                name: "Mustard Oil", // Upsell item
                quantity: 1,
                price_at_purchase: 180.00
            }
        ]
    };

    // 2. Populate HTML
    document.getElementById('o-id').innerText = mockOrder.order_id;
    document.getElementById('o-date').innerText = new Date(mockOrder.order_date).toLocaleDateString();
    document.getElementById('o-payment').innerText = mockOrder.payment_method;
    document.getElementById('o-total').innerText = mockOrder.total_amount;

    // Status Badge Logic
    const statusEl = document.getElementById('o-status');
    statusEl.innerText = mockOrder.status;
    statusEl.className = `order-status-badge status-${mockOrder.status.toLowerCase()}`;

    // 3. Render Items (1:M)
    const itemsContainer = document.getElementById('order-items-list');
    itemsContainer.innerHTML = '';
    
    mockOrder.items.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.className = 'order-item-row';
        itemRow.innerHTML = `
            <div class="item-left">
                <div class="item-qty">${item.quantity}x</div>
                <div>${item.name}</div>
            </div>
            <div class="item-price">৳${item.price_at_purchase * item.quantity}</div>
        `;
        itemsContainer.appendChild(itemRow);
    });

    // 4. Handle Coupon Relation
    if (mockOrder.coupon_applied) {
        document.getElementById('coupon-display').classList.remove('hidden');
        document.getElementById('c-code').innerText = mockOrder.coupon_applied.code;
        document.getElementById('c-amount').innerText = mockOrder.coupon_applied.discount_amount;
    }
}

// ... existing code ...

// --- WISHLIST LOGIC ---

// Mock "Upcoming" Products Data
const mockWishlist = [
    {
        id: 101,
        name: "Ghost Chili Fire (Naga Morich)",
        description: "Extremely spicy naga chili pickle in mustard oil.",
        launch_date: "2026-02-14", // Valentine's Day Special
        estimated_price: "450",
        image: "🔥"
    },
    {
        id: 102,
        name: "Olive & Honey Fusion",
        description: "A sweet and sour healthy blend.",
        launch_date: "2026-03-01",
        estimated_price: "380",
        image: "🫒"
    },
    {
        id: 103,
        name: "Satkora Beef Pickle",
        description: "Sylheti style beef pickle with citrus.",
        launch_date: "Coming Soon",
        estimated_price: "600",
        image: "🍖"
    }
];

function loadWishlist() {
    const grid = document.getElementById('wishlist-grid');
    const emptyState = document.getElementById('empty-wishlist');
    const badge = document.getElementById('wishlist-count');
    
    // Check if element exists (to avoid errors on other pages)
    if(!grid) return;

    // Simulate fetching user's saved items (using local variable for now)
    // In real app: let items = JSON.parse(localStorage.getItem('wishlist')) || [];
    let items = mockWishlist; 

    // Update Header Badge
    if(badge) badge.innerText = items.length;

    if (items.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    grid.innerHTML = '';
    
    items.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        // Note: added relative positioning for the badge
        card.style.position = 'relative'; 
        
        card.innerHTML = `
            <div class="upcoming-badge">Available: ${item.launch_date}</div>
            <div class="card-img">${item.image}</div>
            <div class="card-details">
                <div class="card-title">${item.name}</div>
                <div class="card-meta">${item.description}</div>
                <div class="card-price" style="color:#777; font-size:1rem;">Est. ৳${item.estimated_price}</div>
                
                <button class="notify-btn" onclick="notifyMe('${item.name}')">🔔 Notify Me</button>
                <span class="remove-link" onclick="removeFromWishlist(${index})">Remove</span>
            </div>
        `;
        grid.appendChild(card);
    });
}

function notifyMe(productName) {
    alert(`We will email you as soon as "${productName}" is back in stock!`);
}

function removeFromWishlist(index) {
    // For demo purposes, we just slice the mock array
    // In production, you would update LocalStorage or API
    mockWishlist.splice(index, 1);
    loadWishlist(); // Re-render
}

// ... existing code ...

// --- DASHBOARD LOGIC ---

function loadDashboard() {
    // 1. Get User Data (Mocking a logged-in user)
    // In production, this comes from an API call using the JWT token
    const user = {
        name: "Rahim Uddin",
        role: "Pickle Lover",
        total_orders: 5,
        referral_code: "RAHIM2025",
        wallet_balance: 250.00,
        recent_activity: [
            { date: "2025-01-02", action: "Order Placed (#10045)", status: "Pending", amount: "-৳1450" },
            { date: "2024-12-28", action: "Referral Reward (Kamal)", status: "Credit", amount: "+৳50" },
            { date: "2024-12-15", action: "Order Placed (#9021)", status: "Delivered", amount: "-৳800" }
        ]
    };

    // 2. Populate Sidebar & Stats
    if(document.getElementById('user-name')) {
        document.getElementById('user-name').innerText = user.name;
        document.getElementById('user-role').innerText = user.role;
        document.getElementById('total-orders').innerText = user.total_orders;
        document.getElementById('wallet-balance').innerText = "৳" + user.wallet_balance;
        
        // Wishlist count from our mock wishlist array
        document.getElementById('wishlist-count-dash').innerText = mockWishlist.length; // From wishlist logic
        
        // Referral Code
        document.getElementById('ref-code').value = user.referral_code;

        // 3. Populate Activity Table
        const tableBody = document.getElementById('activity-rows');
        tableBody.innerHTML = '';

        user.recent_activity.forEach(act => {
            const row = `
                <tr>
                    <td>${act.date}</td>
                    <td>${act.action}</td>
                    <td><span class="badge-text">${act.status}</span></td>
                    <td style="font-weight:bold; color:${act.amount.includes('+') ? 'green' : 'black'}">${act.amount}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    }
}

function copyReferral() {
    const copyText = document.getElementById("ref-code");
    copyText.select();
    copyText.setSelectionRange(0, 99999); // For mobile
    navigator.clipboard.writeText(copyText.value);
    
    const msg = document.getElementById("copy-msg");
    msg.innerText = "Code copied to clipboard!";
    setTimeout(() => { msg.innerText = ""; }, 2000);
}

function logout() {
    localStorage.removeItem('pickle_user'); // Clear session
    localStorage.removeItem('pickle_cart'); // Optional: clear cart on logout
    window.location.href = "login.html";
}

// --- MOCK REVIEW DATA ---
// Structure: Controlled by review_id, linked to product_id and user_id
let mockReviews = [
    {
        review_id: "REV-1001",
        product_id: 1, // Matches Spicy Mango Pickle
        user_name: "Rahim U.",
        rating: 5,
        comment: "Absolutely authentic taste! Reminds me of my grandmother's recipe.",
        date: "2024-12-28"
    },
    {
        review_id: "REV-1002",
        product_id: 1,
        user_name: "Karim B.",
        rating: 4,
        comment: "Very tasty but a bit too much oil for my preference.",
        date: "2025-01-01"
    },
    {
        review_id: "REV-1003",
        product_id: 3, // Matches Garlic Chili Bomb
        user_name: "SpicyLover99",
        rating: 5,
        comment: "This is pure fire! Loved it.",
        date: "2025-01-02"
    }
];

// --- STATE ---
let currentRating = 0;

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    populateProductSelect();
    loadReviews(); // Loads all by default
    initStarRating();
});

// --- 1. POPULATE DROPDOWN ---
function populateProductSelect() {
    // We use 'mockProducts' from the main app.js file
    const select = document.getElementById('product-select');
    
    if (typeof mockProducts !== 'undefined') {
        mockProducts.forEach(p => {
            const option = document.createElement('option');
            option.value = p.id;
            option.textContent = p.name;
            select.appendChild(option);
        });
    }
}

// --- 2. STAR RATING LOGIC ---
function initStarRating() {
    const stars = document.querySelectorAll('.star-input');
    const text = document.getElementById('rating-text');

    stars.forEach(star => {
        star.addEventListener('click', function() {
            currentRating = parseInt(this.getAttribute('data-value'));
            updateStarVisuals(currentRating);
            text.innerText = `You rated: ${currentRating} Star${currentRating > 1 ? 's' : ''}`;
        });

        // Optional: Hover effects handled by CSS, but we could add JS hover logic here if needed
    });
}

function updateStarVisuals(rating) {
    const stars = document.querySelectorAll('.star-input');
    stars.forEach(star => {
        const val = parseInt(star.getAttribute('data-value'));
        if (val <= rating) {
            star.classList.add('active');
            star.innerHTML = "★"; // Filled
        } else {
            star.classList.remove('active');
            star.innerHTML = "☆"; // Outline (optional, or keep star symbol and rely on color)
        }
    });
}

// --- 3. FILTER & RENDER REVIEWS ---
function filterReviewsByProduct() {
    const selectedProdId = document.getElementById('product-select').value;
    loadReviews(selectedProdId);
}

function sortReviews() {
    // Re-render based on current filter + new sort
    filterReviewsByProduct(); 
}

function loadReviews(filterProductId = "all") {
    const list = document.getElementById('reviews-list');
    const title = document.getElementById('reviews-title');
    const statsContainer = document.getElementById('review-stats');
    
    list.innerHTML = "";
    
    // Filter
    let filtered = mockReviews;
    if (filterProductId !== "all") {
        // Convert to number for comparison
        filtered = mockReviews.filter(r => r.product_id === parseInt(filterProductId));
        
        // Update Title to show Product Name
        const prod = mockProducts.find(p => p.id == filterProductId);
        title.innerText = prod ? `Reviews for ${prod.name}` : "Reviews";
    } else {
        title.innerText = "All Reviews";
    }

    // Sort
    const sortType = document.getElementById('sort-reviews').value;
    if (sortType === 'newest') {
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortType === 'highest') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortType === 'lowest') {
        filtered.sort((a, b) => a.rating - b.rating);
    }

    // Update Stats
    updateStats(filtered, statsContainer);

    // Render Cards
    if (filtered.length === 0) {
        list.innerHTML = `<p style="text-align:center; color:#777; padding:20px;">No reviews found for this selection. Be the first!</p>`;
        return;
    }

    filtered.forEach(r => {
        // Find product name for the badge
        const product = mockProducts.find(p => p.id === r.product_id);
        const productName = product ? product.name : "Unknown Product";

        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div class="rc-header">
                <div class="rc-user">
                    <div class="rc-avatar">${r.user_name.charAt(0)}</div>
                    <div class="rc-meta">
                        <h4>${r.user_name}</h4>
                        <span>${r.date}</span>
                    </div>
                </div>
                <div class="rc-rating">
                    ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
                </div>
            </div>
            <div class="rc-body">
                ${r.comment}
            </div>
            <div class="rc-product-badge">Product: ${productName}</div>
            <div class="rc-id">ID: ${r.review_id}</div>
        `;
        list.appendChild(card);
    });
}

function updateStats(reviews, container) {
    if(reviews.length === 0) {
        container.style.display = 'none';
        return;
    }
    container.style.display = 'flex';
    
    const avg = reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length;
    
    container.innerHTML = `
        <div>
            <span class="average-score">${avg.toFixed(1)}</span>
            <div style="font-size:0.8rem; color:#555;">out of 5</div>
        </div>
        <div style="flex:1;">
            <div style="font-weight:bold; color:var(--earth-brown);">${reviews.length} Customer Ratings</div>
            <div style="font-size:0.85rem; color:#666;">Based on selected filters</div>
        </div>
    `;
}

// --- 4. SUBMIT REVIEW LOGIC ---
function submitReview() {
    const prodId = document.getElementById('product-select').value;
    const comment = document.getElementById('review-comment').value;
    
    // Validation
    if (prodId === "all") {
        alert("Please select a product to review.");
        return;
    }
    if (currentRating === 0) {
        alert("Please select a star rating.");
        return;
    }

    // Generate Unique Review ID
    const newId = "REV-" + Date.now();
    
    // Simulate User (In real app, get from Auth)
    const currentUser = JSON.parse(localStorage.getItem('pickle_user')) || { name: "Guest User" };

    const newReview = {
        review_id: newId,
        product_id: parseInt(prodId),
        user_name: currentUser.name,
        rating: currentRating,
        comment: comment,
        date: new Date().toISOString().split('T')[0]
    };

    // Add to Mock Data (In real app, POST to API)
    mockReviews.unshift(newReview); // Add to top

    // Visual Feedback
    alert("Review Submitted Successfully!");

    // Reset Form
    document.getElementById('review-comment').value = "";
    currentRating = 0;
    updateStarVisuals(0);
    document.getElementById('rating-text').innerText = "Click to rate";

    // Refresh List
    filterReviewsByProduct();
}