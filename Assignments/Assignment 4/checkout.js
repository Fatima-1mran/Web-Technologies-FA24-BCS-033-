// checkout.js - used only by checkout.html.
// Validates the form with regular expressions and places a real order via POST /api/orders
// (protected route: only a logged-in user can place an order).

const form = document.querySelector("#checkout-form");

// Regular expressions
const nameRegex = /^[A-Za-z][A-Za-z .'-]{1,49}$/; // letters/spaces, 2-50 chars
const emailRegex = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/; // something@something.xx
const phoneRegex = /^\+?\d{10,14}$/; // optional +, then 10-14 digits
const addressRegex = /^.{10,100}$/; // 10-100 characters

function showError(inputId, message) {
  document.querySelector("#" + inputId + "-error").textContent = message;
  document.querySelector("#" + inputId).classList.toggle("input-bad", message !== "");
}

// returns true if the field is valid, otherwise shows the error and returns false
function check(inputId, regex, message) {
  const value = document.querySelector("#" + inputId).value.trim();
  if (regex.test(value)) {
    showError(inputId, "");
    return true;
  }
  showError(inputId, message);
  return false;
}

const orderSummary = document.querySelector("#order-summary");
const orderTotal = document.querySelector("#order-total");

function renderSummary() {
  if (!orderSummary) return;
  if (cart.length === 0) {
    orderSummary.style.display = "none";
    return;
  }
  getJson("/products")
    .then(function (products) {
      const rows = cart.map(function (item) {
        const product = products.find((p) => p.id === item.id);
        return { ...product, qty: item.qty };
      });
      const total = rows.reduce((sum, r) => sum + r.price * r.qty, 0);
      if (orderTotal) orderTotal.textContent = "USD " + total.toFixed(2);
      orderSummary.style.display = "block";
    })
    .catch(function () {
      orderSummary.style.display = "none";
    });
}

renderSummary();

form.addEventListener("submit", async function (event) {
  event.preventDefault(); // always stop the normal submit first

  // run all four checks (no short-circuit, so every error shows at once)
  const results = [
    check("name", nameRegex, "Enter your full name (letters only, at least 2 characters)."),
    check("email", emailRegex, "Enter a valid email, for example name@example.com."),
    check("phone", phoneRegex, "Enter a valid phone number: 10-14 digits, e.g. 03001234567 or +923001234567."),
    check("address", addressRegex, "Enter your full address (at least 10 characters)."),
  ];

  if (results.includes(false)) {
    return; // invalid -> submission is blocked
  }

  // Placing an order requires a logged-in user (POST /api/orders is protected)
  if (!isLoggedIn()) {
    alert("Please log in or create an account before placing an order.");
    location.href = "login.html?next=checkout.html";
    return;
  }

  const submitBtn = document.querySelector("#checkout-form button[type='submit']");
  const oldBtnText = submitBtn.textContent;
  submitBtn.textContent = "PLACING ORDER...";
  submitBtn.disabled = true;

  try {
    // sends the current cart to the backend, tied to the logged-in user
    const response = await postJson("/orders", { items: cart });

    if (response.ok) {
      const data = await response.json();
      clearCart();
      form.style.display = "none";
      const successBox = document.querySelector("#order-success");
      successBox.style.display = "block";
      successBox.innerHTML =
        "<h2>Thank you! Your order has been placed.</h2>" +
        "<p>Order #" + data.order.id.slice(-6) + " &bull; Total: USD " + data.order.total.toFixed(2) + "</p>" +
        '<p><a href="index.html"><u>Back to home</u></a></p>';
    } else {
      const data = await response.json();
      alert(data.error || "Order could not be placed.");
    }
  } catch (error) {
    console.error("Order failed:", error);
    alert("Order could not be placed. Is the backend running?");
  } finally {
    submitBtn.textContent = oldBtnText;
    submitBtn.disabled = false;
  }
});

// If the cart is empty there is nothing to check out
if (cart.length === 0) {
  form.style.display = "none";
  document.querySelector("#empty-msg").style.display = "block";
}
