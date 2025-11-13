let welcomeMsg = document.querySelector(".welcome h1");
let userName = localStorage.getItem("loggedInUser");
let logoutBtn = document.querySelector("#logoutBtn");

if (userName) {
  welcomeMsg.innerHTML = `Welcome ${userName}`;
} else {
  window.location.href = "../index.html";
}

function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "../index.html";
}

logoutBtn.addEventListener("click", logout);
