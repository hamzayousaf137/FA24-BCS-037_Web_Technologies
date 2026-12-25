// Code that every page uses (loaded before shop.js)

// ---------- Hamburger menu ----------
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
  menu.classList.toggle("show");
});

// ---------- Message box (green = success, red = danger) ----------
function showMessage(text, type) {
  const box = document.getElementById("message");
  box.innerHTML = '<div class="alert alert-' + type + '"></div>';
  box.firstChild.textContent = text;

  setTimeout(function () {
    box.innerHTML = "";
  }, 2500);
}

// ---------- Price as text: 2500 -> "Rs. 2,500" ----------
function formatPrice(price) {
  return "Rs. " + price.toLocaleString("en-US");
}

// ---------- Talk to the API ----------

// GET /api/products -> the array of products as JSON
async function getProducts() {
  try {
    const response = await fetch("/api/products");
    return await response.json();
  } catch (err) {
    console.error(err);
    showMessage("Could not load products. Is the server running?", "danger");
    return [];
  }
}
