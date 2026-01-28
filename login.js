function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  const role = document.getElementById("role").value;
  const error = document.getElementById("error");

  error.textContent = "";

  if (!username || !password || !role) {
    error.textContent = "All fields are required";
    return;
  }

  // Password validation rule
  const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (!passwordPattern.test(password)) {
    error.textContent =
      "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
    return;
  }

  // Demo authentication (frontend-only)
  localStorage.setItem(
    "user",
    JSON.stringify({ username, role })
  );

  window.location.href = "index.html";
}
