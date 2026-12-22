// api.js - thin client for the Assignment 4 backend (Node.js/Express + MongoDB).
// All calls go to the real REST API instead of a local JSON file.
const API_BASE = "http://localhost:3000/api";

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: "Bearer " + token } : {}),
    ...options.headers,
  };
  const response = await fetch(API_BASE + path, { ...options, headers });
  return response;
}

async function getJson(path) {
  const response = await apiRequest(path);
  if (!response.ok) {
    throw new Error("API error " + response.status);
  }
  return await response.json();
}

async function postJson(path, body) {
  const response = await apiRequest(path, {
    method: "POST",
    body: JSON.stringify(body),
  });
  return response;
}
