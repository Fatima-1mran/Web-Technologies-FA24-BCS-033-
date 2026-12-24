// products.js - used by the home and sunglasses pages.

// One click listener for the whole container (event delegation),
// because there are many buttons inside it.
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    addToCart(event.target.dataset.id);
    flashButton(event.target);
  }
});
