
const products = [
    { name: "Luxury Sofa", price: 45000, category: "sofas", tag: "BEST SELLER", tagClass: "best-seller", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600" },
    { name: "Modern Bed", price: 65000, category: "beds", tag: "NEW", tagClass: "new", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600" },
    { name: "Wooden Table", price: 18000, category: "tables", image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600" },
    { name: "Comfort Chair", price: 12000, category: "chairs", tag: "SALE", tagClass: "sale", image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=600" },
    { name: "Modern Lamp", price: 8500, category: "tables", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600" },
    { name: "Wooden Cabinet", price: 32000, category: "tables", tag: "NEW", tagClass: "new", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600" },
    { name: "Designer Sofa", price: 55000, category: "sofas", tag: "SALE", tagClass: "sale", image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600" },
    { name: "Dining Table", price: 38000, category: "tables", tag: "BEST SELLER", tagClass: "best-seller", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600" },
    { name: "Classic Armchair", price: 16000, category: "chairs", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600" },
    { name: "Bedside Table", price: 9500, category: "tables", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600" },
    { name: "Bedside Lamp", price: 7500, category: "tables", tag: "NEW", tagClass: "new", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600" },
    { name: "Modern Bookshelf", price: 24000, category: "tables", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600" },
    { name: "Coffee Table", price: 14000, category: "tables", tag: "SALE", tagClass: "sale", image: "https://images.unsplash.com/photo-1615874694520-474822394e73?w=600" },
    { name: "Office Chair", price: 19000, category: "chairs", image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600" },
    { name: "Wooden Wardrobe", price: 48000, category: "beds", tag: "BEST SELLER", tagClass: "best-seller", image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=600" },
    { name: "Modern TV Unit", price: 27000, category: "tables", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600" },
    { name: "Lounge Chair", price: 22000, category: "chairs", tag: "NEW", tagClass: "new", image: "https://images.unsplash.com/photo-1617104678098-de229db51175?w=600" },
    { name: "Dining Chair", price: 11000, category: "chairs", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&sat=-30" },
    { name: "Side Table", price: 12500, category: "tables", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&sat=-30" },
    { name: "Premium Sofa", price: 72000, category: "sofas", tag: "BEST SELLER", tagClass: "best-seller", image: "https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600&sat=-30" }
];

// CART
let cart = [];

const productList = document.getElementById("product-list");

// SHOW PRODUCTS
function displayProducts(items) {
    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found!</p>";
        return;
    }

    items.forEach((product) => {
        const index = products.indexOf(product);

        productList.innerHTML += `
            <div class="product-card" onclick="openProductDetails(${index})">

                ${product.tag ? `
                    <span class="product-badge ${product.tagClass}">
                        ${product.tag}
                    </span>
                ` : ""}

                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">
                    <h3>${product.name}</h3>

                    <p class="price">
                        Rs. ${product.price.toLocaleString("en-PK")}
                    </p>

                    <button onclick="event.stopPropagation(); addToCart(${index})">
                        <i class="fa-solid fa-cart-plus"></i>
                        Add to Cart
                    </button>
                </div>

            </div>
        `;
    });
}

// ADD TO CART
function addToCart(index) {
    const product = products[index];
    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartCount();
    displayCart();
}

// UPDATE CART COUNT
function updateCartCount() {
    const count = document.getElementById("cart-count");

    if (count) {
        count.textContent = cart.reduce(
            (total, item) => total + item.quantity, 0
        );
    }
}

// OPEN CART
function openCart() {
    document.getElementById("cart-panel").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
    displayCart();
}

// CLOSE CART
function closeCart() {
    document.getElementById("cart-panel").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
}

// DISPLAY CART
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div>
                    <h3>${item.name}</h3>

                    <p>Rs. ${item.price.toLocaleString("en-PK")}</p>

                    <button onclick="changeQuantity(${index}, -1)">−</button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                    <button onclick="removeFromCart(${index})">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>
                </div>

            </div>
        `;
    });

    cartTotal.textContent = total.toLocaleString("en-PK");
}

// CHANGE QUANTITY
function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCartCount();
    displayCart();
}

// REMOVE FROM CART
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    displayCart();
}

// SEARCH AND CATEGORY FILTER
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

function filterProducts() {
    const searchValue = searchInput.value.toLowerCase();
    const categoryValue = categoryFilter.value;

    const filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "all" || product.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filtered);
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}

// CHECKOUT
function openCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closeCart();
    document.getElementById("checkout-overlay").classList.add("active");
}

function closeCheckout() {
    document.getElementById("checkout-overlay").classList.remove("active");
}

// PLACE ORDER
const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        alert("Thank you! Your order has been placed successfully.");

        cart = [];
        updateCartCount();
        displayCart();
        closeCheckout();
        checkoutForm.reset();
    });
}

// PRODUCT DETAILS
function openProductDetails(index) {
    const product = products[index];

    document.getElementById("details-image").src = product.image;
    document.getElementById("details-name").textContent = product.name;

    document.getElementById("details-price").textContent =
        "Rs. " + product.price.toLocaleString("en-PK");

    document.getElementById("details-category").textContent =
        "Category: " + product.category;

    document.getElementById("details-description").textContent =
        "Explore this beautiful " + product.name +
        " from WOODORA. A stylish choice for your home.";

    document.getElementById("details-cart-btn").onclick = function() {
        addToCart(index);
        closeProductDetails();
    };

    document.getElementById("product-details-overlay")
        .classList.add("active");
}

// CLOSE PRODUCT DETAILS
function closeProductDetails() {
    document.getElementById("product-details-overlay")
        .classList.remove("active");
}

// INITIAL DISPLAY
displayProducts(products);
updateCartCount();
