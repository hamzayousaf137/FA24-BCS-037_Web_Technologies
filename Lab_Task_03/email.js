// something @ something . something, with no spaces
var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

var email = document.getElementById("email");
var message = document.getElementById("message");

email.addEventListener("input", function () {
  if (email.value === "") {
    message.textContent = "";
  } else if (pattern.test(email.value)) {
    message.textContent = "✔ Valid email";
    message.className = "mt-2 fw-bold text-success";
  } else {
    message.textContent = "✖ Invalid email";
    message.className = "mt-2 fw-bold text-danger";
  }
});
