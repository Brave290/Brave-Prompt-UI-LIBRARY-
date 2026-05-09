// cart.js – shopping cart management (no alerts)

function getCart() {
    return JSON.parse(localStorage.getItem('petCart') || '[]');
}

function saveCart(cart) {
    localStorage.setItem('petCart', JSON.stringify(cart));
}

function addToCart(product) {
    var cart = getCart();
    var existing = cart.find(function (item) {
        return item.id === product.id;
    });
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    saveCart(cart);
    updateCartBadge();
    // No alert – the page that called addToCart will show its own feedback
}

function updateCartBadge() {
    var cart = getCart();
    var count = 0;
    cart.forEach(function (item) {
        count += item.quantity;
    });
    var badge = document.getElementById('cartBadge');
    if (badge) {
        badge.textContent = count;
    }
}

function removeFromCart(id) {
    var cart = getCart().filter(function (item) {
        return item.id !== id;
    });
    saveCart(cart);
    updateCartBadge();
}

function updateQuantity(id, newQuantity) {
    var cart = getCart();
    var item = cart.find(function (item) {
        return item.id === id;
    });
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(id);
        } else {
            item.quantity = newQuantity;
            saveCart(cart);
            updateCartBadge();
        }
    }
}