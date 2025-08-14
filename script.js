function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  const adminName = "Henry";
  const adminPassword = "solarPower2025";

  if (username === adminName && password === adminPassword) {
    message.style.color = "green";
    message.textContent = "Welcome to Earn-Online, Administrator!";
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1000);
  } else {
    message.textContent = "Access denied. Please pay UGX 5000 to continue.";
  }
}