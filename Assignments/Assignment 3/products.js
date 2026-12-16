// products.js - used by index.html and sunglasses.html.
// Loads products.json with fetch and builds the product cards.

// Builds the HTML of one card. "isSlider" is true on the home page (shows NEW tag + heart)
function makeCard(p, isSlider) {
  const top = isSlider
    ? `<div class="card-top">
         <span class="new-tag">NEW</span>
         <img class="heart" src="assets/heart.svg" alt="heart" />
       </div>`
    : "";
  const hover = p.hoverImage
    ? `<img class="second-img" src="${p.hoverImage}" alt="${p.name} other view" />`
    : "";
  const polarized = p.polarized
    ? `<p class="card-small"><img src="assets/polarized.svg" alt="" /> Polarized</p>`
    : "";
  const colors = isSlider ? "" : `<p class="card-small">${p.colors}</p>`;

  return `
    <div class="big-card">
      ${top}
      <a href="${p.link}">
        <div class="card-img-box">
          <img class="card-img" src="${p.image}" alt="${p.name} sunglasses" />
          ${hover}
        </div>
      </a>
      <div class="card-text">
        <p class="card-name">${p.name}</p>
        <p class="card-price">USD ${p.price.toFixed(2)}</p>
        ${polarized}
        ${colors}
        <button class="add-btn" type="button" data-id="${p.id}">ADD TO CART</button>
      </div>
    </div>`;
}

async function loadProducts() {
  const slider = document.querySelector("#product-slider"); // home page
  const list = document.querySelector("#product-list"); // sunglasses page
  const container = slider || list;

  try {
    const response = await fetch("products.json");
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }
    const products = await response.json();

    if (slider) {
      // home page: only the products marked as new
      const newOnes = products.filter((p) => p.isNew);
      slider.innerHTML = newOnes.map((p) => makeCard(p, true)).join("");
    } else {
      list.innerHTML = products.map((p) => makeCard(p, false)).join("");
      document.querySelector(".result-count").textContent =
        products.length + " Results";
    }
  } catch (error) {
    console.error("Could not load products:", error);
    container.innerHTML =
      "<p>Sorry, products could not be loaded. Open the site with a local server (see README).</p>";
  }
}

// One click listener for the whole container (event delegation),
// because the buttons are created later by JavaScript.
document.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-btn")) {
    addToCart(event.target.dataset.id);
    flashButton(event.target);
  }
});

loadProducts();
