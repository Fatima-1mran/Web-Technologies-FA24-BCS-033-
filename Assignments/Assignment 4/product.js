// product.js - used by product.html. Loads one product's details from the API
// (GET /api/products/:id) instead of being a static page.

(function () {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "rb2236";

  const nameEl = document.querySelector(".detail-name");
  const priceEl = document.querySelector(".detail-price");
  const bigImg = document.querySelector(".big-img");
  const addBtn = document.querySelector(".big-add-btn[data-id]");

  async function loadProduct() {
    try {
      const product = await getJson("/products/" + productId);

      if (nameEl) nameEl.textContent = product.name;
      if (priceEl) priceEl.textContent = "USD " + product.price.toFixed(2);
      if (bigImg) bigImg.src = product.image;
      if (addBtn) addBtn.dataset.id = product.id;

      // small colour thumbnails
      const thumbs = document.querySelectorAll(".colour-row img");
      if (thumbs.length && product.image) {
        thumbs[0].src = product.image;
      }

      document.title = product.name + " | Ray-Ban";
    } catch (error) {
      console.error("Could not load product:", error);
      // fall back to the static HTML already in the page
    }
  }

  loadProduct();
})();
