var username = JSON.parse(localStorage.getItem("WelcomeUsername"));

if (username) {
  document.getElementById("username").textContent = username;
} else {
  window.location.href = "index.html";
}

function logout() {
  localStorage.removeItem("WelcomeUsername");
  window.location.href = "index.html";
}
