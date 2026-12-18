// The cart is an array like [{ productId: 1, quantity: 2 }]
// (same shape as the cookie cart in the MERN project's routes/shop/cart.js).
// It is loaded from localStorage so it is not lost when we move to another page.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save the cart and refresh the number in the navbar
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Add a product. If it is already in the cart, only increase the quantity.
function addToCart(productId, quantity) {
  const item = cart.find(function (i) {
    return i.productId === productId;
  });

  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ productId: productId, quantity: quantity });
  }
  saveCart();
}

// Set a new quantity for one product
function changeQuantity(productId, quantity) {
  const item = cart.find(function (i) {
    return i.productId === productId;
  });

  if (item) {
    item.quantity = quantity;
  }
  saveCart();
}

// Remove a product: keep every item except this one
function removeFromCart(productId) {
  cart = cart.filter(function (i) {
    return i.productId !== productId;
  });
  saveCart();
}

// Empty the cart (used after checkout)
function clearCart() {
  cart = [];
  saveCart();
}

// Total number of items, e.g. 2 headphones + 1 mouse = 3
function getCartCount() {
  return cart.reduce(function (total, item) {
    return total + item.quantity;
  }, 0);
}
