# Assignment 3 - Making It Interactive (Ray-Ban clone)

**Same reference site as Assignment 2:** Ray-Ban Global - https://www.ray-ban.com/global

## How to run

The product data is loaded with `fetch()`, which does **not** work when you double-click an HTML file (`file://`).
Open the folder with a local server, for example:

- VS Code: "Live Server" extension -> Open with Live Server on `index.html`, or
- Terminal: `python -m http.server 8000` inside this folder, then open http://localhost:8000

## Files

| File | What it does |
| --- | --- |
| `index.html`, `sunglasses.html`, `product.html` | Pages from Assignment 2 (product cards are now created by JavaScript) |
| `cart.html` | Cart page (list, change quantity, remove, total) |
| `checkout.html` | Checkout form with regex validation |
| `products.json` | All product data (name, price, images, ...) |
| `cart.js` | Shared on every page: cart array, add / change / remove, header count |
| `products.js` | `fetch` products.json and render the cards (home + sunglasses) |
| `cart-page.js` | Renders the cart with `map` / `find` / `reduce` |
| `checkout.js` | Form validation with regular expressions |
| `styles.css` | Assignment 2 styles + a few new rules for cart, badge and form |

## How it works

- **Add to Cart:** click handler calls `addToCart(id)`. The cart is an array of `{ id, qty }`; the red number on the header bag icon is the sum of all quantities (`reduce`). The array is also saved in `localStorage` so it is not lost when moving between pages.
- **Cart page:** fetches `products.json`, joins it with the cart (`map` + `find`), re-renders on every change, `filter` removes an item, `reduce` gives the total.
- **Checkout:** `novalidate` form + `submit` handler with `preventDefault()`. Name, email, phone and address are tested with regular expressions; an invalid field shows a red message and the order is blocked. A valid form clears the cart and shows a thank-you message.
- **Products from JSON:** the grids in `index.html` and `sunglasses.html` are empty containers filled by `products.js` after `fetch("products.json")`.

## Notes

- `product.html` (RB2236 detail page) is still static as in Assignment 2; its Add to Cart button adds the chosen quantity.
- Bootstrap 5 (CDN) is still used for the navbar and the product page columns.
