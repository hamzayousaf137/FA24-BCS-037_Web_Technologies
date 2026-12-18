// Login page: POST /api/auth/login
const form = document.getElementById("login-form");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const result = await sendJson("/api/auth/login", { email: email, password: password });

  if (result.status === 200) {
    saveLogin(result.data); // keep the token
    window.location.href = "index.html";
  } else {
    showMessage(result.data.msg, "danger"); // for example "Invalid email or password"
  }
});
