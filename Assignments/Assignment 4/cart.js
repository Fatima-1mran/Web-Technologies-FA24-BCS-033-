// cart.js - loaded on EVERY page. Holds the cart and updates the header count.

// The cart is an array of { id, qty }. It lives in memory while the page is open.
// localStorage is only used so the cart is not lost when we move to another page.
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, qty = 1) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty += qty; // already in cart -> just increase quantity
  } else {
    cart.push({ id: id, qty: qty });
  }
  saveCart();
}

function changeQty(id, qty) {
  const item = cart.find((i) => i.id === id);
  if (item) {
    item.qty = qty;
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  saveCart();
}

function clearCart() {
  cart = [];
  saveCart();
}

// Total number of items = sum of all quantities
function updateCartCount() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  document.querySelector(".cart-count").textContent = count;
}

// Shows the signed-in state (or a sign-in prompt) on the user icon in the header.
function updateAuthUI() {
  const userIcon = document.querySelector(".user-icon");
  if (!userIcon) return;
  const user = getUser();
  if (user) {
    userIcon.title = "Signed in as " + user.email + " - click to sign out";
    userIcon.onclick = function (event) {
      event.preventDefault();
      logout();
      location.reload();
    };
  } else {
    userIcon.title = "Sign in / create account";
    userIcon.onclick = function (event) {
      event.preventDefault();
      location.href = "login.html";
    };
  }
}

// Button on the product page
function setupProductPageButton() {
  const button = document.querySelector(".big-add-btn[data-id]"); // only the product page button has data-id
  if (!button) return;
  button.addEventListener("click", function () {
    const qty = Number(document.querySelector("#qty").value);
    addToCart(button.dataset.id, qty);
    flashButton(button);
  });
}

// Small feedback: button says ADDED for a moment
function flashButton(button) {
  const oldText = button.textContent;
  button.textContent = "ADDED \u2713";
  setTimeout(function () {
    button.textContent = oldText;
  }, 1000);
}

updateCartCount();
setupProductPageButton();
updateAuthUI();
