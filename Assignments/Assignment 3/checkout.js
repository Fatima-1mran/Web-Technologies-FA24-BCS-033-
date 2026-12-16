// checkout.js - used only by checkout.html. Validates the form with regular expressions.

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

form.addEventListener("submit", function (event) {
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

  // all valid
  clearCart();
  form.style.display = "none";
  document.querySelector("#order-success").style.display = "block";
});

// If the cart is empty there is nothing to check out
if (cart.length === 0) {
  form.style.display = "none";
  document.querySelector("#empty-msg").style.display = "block";
}
