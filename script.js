
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        emoji: "🎧"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        emoji: "⌚"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 2499,
        emoji: "👟"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        emoji: "🎒"
    },
    {
        id: 5,
        name: "Camera",
        price: 3499,
        emoji: "📷"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 599,
        emoji: "🕶️"
    }
];

let cart = [];

const productsContainer = document.getElementById("products");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalElement = document.getElementById("total");

const checkoutButton = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const closeModalButton = document.getElementById("close-modal");
const checkoutDetails = document.getElementById("checkout-details");
const checkoutTotal = document.getElementById("checkout-total");

// Display products dynamically
function displayProducts() {
    productsContainer.innerHTML = "";

    products.forEach(function (product) {
        const productCard = document.createElement("div");
        productCard.className = "product-card";

        productCard.innerHTML = `
            <div class="product-emoji">${product.emoji}</div>
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productsContainer.appendChild(productCard);
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(function (item) {
        return item.id === productId;
    });

    const cartItem = cart.find(function (item) {
        return item.id === productId;
    });

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

// Display cart items
function displayCart() {
    cartItemsContainer.innerHTML = "";

    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function (item) {
        total += item.price * item.quantity;
        itemCount += item.quantity;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <strong>${item.emoji} ${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>
            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItemsContainer.appendChild(cartItem);
    });

    cartCount.textContent = itemCount;
    totalElement.textContent = total;
}

// Remove product from cart
function removeFromCart(productId) {
    cart = cart.filter(function (item) {
        return item.id !== productId;
    });

    displayCart();
}

// Checkout preview
checkoutButton.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }

    checkoutDetails.innerHTML = "";

    cart.forEach(function (item) {
        const itemDetails = document.createElement("p");

        itemDetails.textContent =
            `${item.name} × ${item.quantity} = ₹${item.price * item.quantity}`;

        checkoutDetails.appendChild(itemDetails);
    });

    checkoutTotal.textContent = totalElement.textContent;
    checkoutModal.classList.add("show");
});

// Close checkout modal
closeModalButton.addEventListener("click", function () {
    checkoutModal.classList.remove("show");
});

// Close modal by clicking outside
checkoutModal.addEventListener("click", function (event) {
    if (event.target === checkoutModal) {
        checkoutModal.classList.remove("show");
    }
});

// Start the app
displayProducts();
displayCart();
