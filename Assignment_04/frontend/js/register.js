// Register page: POST /api/auth/register
const form = document.getElementById("register-form");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  // quick check in the browser (the server checks again)
  if (password.length < 8) {
    showMessage("Password must be at least 8 characters long", "danger");
    return;
  }

  const result = await sendJson("/api/auth/register", { name: name, email: email, password: password });

  if (result.status === 201) {
    saveLogin(result.data); // registering also logs the user in
    window.location.href = "index.html";
  } else {
    showMessage(result.data.msg, "danger"); // for example "That email is already registered"
  }
});
