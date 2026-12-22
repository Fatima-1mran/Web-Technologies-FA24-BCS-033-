// auth.js - login / register / token helpers for the Assignment 4 backend.

async function register(name, email, password) {
  const response = await postJson("/auth/register", {
    name: name,
    email: email,
    password: password,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Registration failed");
  }
  return data;
}

async function login(email, password) {
  const response = await postJson("/auth/login", {
    email: email,
    password: password,
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Login failed");
  }
  localStorage.setItem("token", data.token);
  localStorage.setItem("user", JSON.stringify(data.user));
  return data;
}

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

function getUser() {
  const raw = localStorage.getItem("user");
  return raw ? JSON.parse(raw) : null;
}

function isLoggedIn() {
  return !!localStorage.getItem("token");
}
