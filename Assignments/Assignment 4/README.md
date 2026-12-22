# Assignment 4 — A Real Backend: API, Database, and Login

**Same reference site as Assignment 2:** Ray-Ban Global - https://www.ray-ban.com/global

## What this assignment does
Replaces the static `products.json` file from Assignment 3 with a real backend server and a real database, and adds user accounts.

- **Backend:** Node.js + Express REST API connected to MongoDB (`server/` folder)
- **Frontend:** the Assignment 3 shop (home, sunglasses list, product detail, cart, checkout) updated to call the API with `fetch`, plus new login and register pages
- **Auth:** real user accounts with passwords hashed by bcrypt (never plain text), JWT token-based authentication protecting `POST /api/orders` (only a logged-in user can place an order)

## Folder contents

| File / folder | What it is |
|---------------|------------|
| `server/` | Backend code: Express app, route files, custom middleware (request logger + JWT auth check), `.env` example, seed data, and a README with run instructions |
| `index.html`, `sunglasses.html`, `product.html`, `cart.html`, `checkout.html` | Shop pages — product data now comes from `GET /api/products` |
| `login.html`, `register.html` | New user account pages |
| `api.js`, `auth.js` | Frontend API client and login/register/token helpers |
| `products.js`, `cart-page.js`, `checkout.js`, `product.js`, `cart.js` | Updated to call the real API; checkout creates an order via `POST /api/orders` |
| `styles.css` | Assignment 3 styles + login/register and order-summary rules |
| `assets/` | Images, icons and fonts (same as Assignment 3) |
| `completion.pdf` | Completion PDF with a screenshot of a successful API call |

## How to run

**1. Start the backend** (see `server/README.md` for full details):

```powershell
# start MongoDB if it is not running yet
mongod --dbpath C:\path\to\mongodb\data

cd server
npm install
npm start   # API on http://localhost:3000
```

The backend seeds the `products` collection from Assignment 3's `products.json` on first start, so products appear immediately.

**2. Open the frontend** with a local server (fetch does not work on `file://`):

```powershell
python -m http.server 8000
```
then open http://localhost:8000 (or use VS Code "Live Server" on `index.html`).

**3. Try it out**
- Browse products (loaded from the API)
- Register at `/register.html` and log in at `/login.html`
- Add items to the cart and go to Checkout — placing an order calls the protected `POST /api/orders` endpoint and ties the order to your account

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List all products |
| GET | `/api/products/:id` | Single product details |
| POST | `/api/auth/register` | Register (bcrypt-hashed password) |
| POST | `/api/auth/login` | Login (returns JWT token) |
| POST | `/api/orders` | Create an order from the cart (requires login) |

## Deliverables

- `server/` — backend + run notes + database it expects (MongoDB)
- updated frontend calling the API via `fetch`, with login/register pages
- `README.md` — this file (same reference site as Assignment 2)
- `completion.pdf` — completion PDF with a screenshot of a successful API call
