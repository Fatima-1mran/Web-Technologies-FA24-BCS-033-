// cart-page.js - used only by cart.html.
// The cart only stores { id, qty }, so we fetch the products from the API to get names/prices/images.

async function showCart() {
  const itemsBox = document.querySelector("#cart-items");
  const summary = document.querySelector("#cart-summary");

  if (cart.length === 0) {
    itemsBox.innerHTML = "<p class='cart-empty'>Your cart is empty.</p>";
    summary.style.display = "none";
    return;
  }

  try {
    const response = await fetch(API_URL + "/products");
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }
    const products = (await response.json()).data;

    // join cart items with product data
    const rows = cart.map(function (item) {
      const product = products.find((p) => p.id === item.id);
      return { ...product, qty: item.qty };
    });

    itemsBox.innerHTML = rows
      .map(
        (r) => `
        <div class="cart-row">
          <img src="${r.image}" alt="${r.name}" />
          <div class="cart-info">
            <p class="card-name">${r.name}</p>
            <p>USD ${r.price.toFixed(2)}</p>
          </div>
          <input class="qty-box" type="number" min="1" max="10" value="${r.qty}" data-id="${r.id}" />
          <p class="cart-line-total">USD ${(r.price * r.qty).toFixed(2)}</p>
          <button class="remove-btn" type="button" data-id="${r.id}">REMOVE</button>
        </div>`
      )
      .join("");

    const total = rows.reduce((sum, r) => sum + r.price * r.qty, 0);
    document.querySelector("#cart-total").textContent = "USD " + total.toFixed(2);
    summary.style.display = "block";
  } catch (error) {
    console.error("Could not load cart:", error);
    itemsBox.innerHTML =
      "<p>Sorry, the cart could not be loaded. Check that the server is running (see README).</p>";
  }
}

// change quantity
document.querySelector("#cart-items").addEventListener("change", function (event) {
  if (event.target.classList.contains("qty-box")) {
    let qty = Number(event.target.value);
    if (!Number.isInteger(qty) || qty < 1) qty = 1; // do not allow 0 / negative / decimals
    if (qty > 10) qty = 10;
    changeQty(event.target.dataset.id, qty);
    showCart();
  }
});

// remove item
document.querySelector("#cart-items").addEventListener("click", function (event) {
  if (event.target.classList.contains("remove-btn")) {
    removeFromCart(event.target.dataset.id);
    showCart();
  }
});

showCart();
