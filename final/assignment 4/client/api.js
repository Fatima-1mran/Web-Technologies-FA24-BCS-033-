const API_URL = "http://localhost:3000/api";

function getToken() {
  return localStorage.getItem("token");
}

function getUser() {
  return JSON.parse(localStorage.getItem("user"));
}

function saveLogin(data) {
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

document.querySelector(".user-icon").addEventListener("click", function () {
  window.location.href = "/login";
});
