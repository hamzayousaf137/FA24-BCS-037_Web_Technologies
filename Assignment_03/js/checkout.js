// Checkout page: check the form with regular expressions
const form = document.getElementById("checkout-form");

// One regular expression for every field
const patterns = {
  name: /^[A-Za-z ]{3,}$/,                 // letters and spaces, at least 3
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,     // something@something.something
  phone: /^03\d{2}-?\d{7}$/,               // 0300-1234567 or 03001234567
  address: /^.{10,}$/                      // any 10 or more characters
};

// The error text for every field
const errors = {
  name: "Name must have at least 3 letters (letters and spaces only).",
  email: "Enter a valid email, for example name@example.com",
  phone: "Enter a valid phone number, for example 0300-1234567",
  address: "Address must have at least 10 characters."
};

// Check one field. Shows or clears its error. Returns true if the field is correct.
function checkField(field) {
  const input = document.getElementById(field);
  const errorBox = document.getElementById(field + "-error");
  const isValid = patterns[field].test(input.value.trim());

  errorBox.textContent = isValid ? "" : errors[field];
  input.classList.toggle("is-invalid", !isValid); // red border from Bootstrap
  return isValid;
}

form.addEventListener("submit", function (event) {
  // stop the browser from submitting, we check first
  event.preventDefault();

  if (cart.length === 0) {
    showMessage("Your cart is empty", "danger");
    return;
  }

  // check all 4 fields, so every error is shown at the same time
  const results = Object.keys(patterns).map(checkField);

  // if any field is wrong, stop here (the order is blocked)
  if (results.includes(false)) {
    return;
  }

  showMessage("Order placed successfully!", "success");
  clearCart();
  form.reset();

  // go back to the home page after 2 seconds
  setTimeout(function () {
    window.location.href = "index.html";
  }, 2000);
});
