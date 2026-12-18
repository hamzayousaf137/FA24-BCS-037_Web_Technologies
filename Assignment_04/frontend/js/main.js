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

// ---------- Login state (the token is saved in localStorage) ----------
function getToken() {
  return localStorage.getItem("token");
}

function saveLogin(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("userName", data.user.name);
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("userName");
  window.location.href = "index.html";
}

// Show Login/Register when logged out, and Logout when logged in
function updateNavbar() {
  const loggedIn = getToken() !== null;
  const logoutLink = document.getElementById("logout-link");

  document.getElementById("login-link").style.display = loggedIn ? "none" : "";
  document.getElementById("register-link").style.display = loggedIn ? "none" : "";
  logoutLink.style.display = loggedIn ? "" : "none";
  logoutLink.textContent = "Logout (" + localStorage.getItem("userName") + ")";
}
updateNavbar();

document.getElementById("logout-link").addEventListener("click", function (event) {
  event.preventDefault();
  logout();
});

// ---------- Talk to the API ----------

// GET /api/products -> all products from the database
let allProducts = null;

async function getProducts() {
  // already loaded once? use it again
  if (allProducts) {
    return allProducts;
  }

  try {
    const response = await fetch("/api/products");
    allProducts = await response.json();
    return allProducts;
  } catch (err) {
    console.error(err);
    showMessage("Could not load products. Is the server running?", "danger");
    return [];
  }
}

// POST with a JSON body. Returns { status, data } so the page can check the status code.
// If a token is given, it is sent in the x-auth-token header (for protected routes).
async function sendJson(url, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) {
    headers["x-auth-token"] = token;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: headers,
      body: JSON.stringify(body)
    });
    const data = await response.json();
    return { status: response.status, data: data };
  } catch (err) {
    console.error(err);
    return { status: 0, data: { msg: "Could not reach the server" } };
  }
}
