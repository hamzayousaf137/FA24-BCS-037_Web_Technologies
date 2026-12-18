// Code that every page uses (loaded after cart.js on every page)

// ---------- Hamburger menu ----------
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
  menu.classList.toggle("show");
});

// ---------- Cart number in the navbar ----------
function updateCartCount() {
  document.getElementById("cart-count").textContent = getCartCount();
}
updateCartCount();

// ---------- Message box (like req.flash in the MERN project) ----------
// type is a Bootstrap colour: "success" (green) or "danger" (red)
function showMessage(text, type) {
  const box = document.getElementById("message");
  box.innerHTML = '<div class="alert alert-' + type + '">' + text + "</div>";

  setTimeout(function () {
    box.innerHTML = "";
  }, 2500);
}

// ---------- Price as text: 2500 -> "Rs. 2,500" ----------
function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

// ---------- Load the products from products.json with fetch ----------
let allProducts = null;

async function getProducts() {
  // already loaded once? use it again
  if (allProducts) {
    return allProducts;
  }

  try {
    const response = await fetch("products.json");
    allProducts = await response.json();
    return allProducts;
  } catch (err) {
    console.error(err);
    showMessage("Could not load products. Open the site with Live Server.", "danger");
    return [];
  }
}
