# Lab Final - CSC336 Web Technologies

**Name:** Fatima Khan
**Roll number:** FA24-BCS-033

| Number                | Working         | Value |
| --------------------- | --------------- | ----- |
| N                     | last two digits | 33    |
| P (products seeded)   | (33 mod 5) + 8  | 11    |
| S (products per page) | (33 mod 4) + 4  | 5     |
| L (low stock limit)   | (33 mod 6) + 2  | 5     |

- Baseline commit: a copy of my Assignment 4, as the instructor allowed
- Removed: the `assignment 4/` folder from that copy
- Pages are now in `views/`, with styles and images in `public/`

## How to run

Needs Node.js 18+ and MongoDB.

1. `npm install`
2. Copy `.env.example` to `.env` and set the values
3. `npm run seed`
4. `npm start`, then open http://localhost:3000

| Variable         | Meaning                              |
| ---------------- | ------------------------------------ |
| `PORT`           | Server port (3000 if not set)        |
| `MONGO_URI`      | MongoDB connection string            |
| `SESSION_SECRET` | Secret that signs the session cookie |
| `ADMIN_PASSWORD` | Password for the admin panel         |

## Routes

- `GET /` - home page with search, category filter, sort and pagination
- `GET /sunglasses` - redirects to the product list on the home page
- `GET /products/:id` - one product
- `GET /admin/login` - login form
- `POST /admin/login` - checks the password and starts the admin session
- `POST /admin/logout` - destroys the session
- `GET /admin/products` - table of all products
- `GET /admin/products/new` - empty product form
- `POST /admin/products` - creates a product
- `GET /admin/products/:id/edit` - filled product form
- `POST /admin/products/:id` - updates a product
- `POST /admin/products/:id/delete` - deletes a product

## Files changed (compared with the baseline copy)

- Added: `app.js`, `seed.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`
- Added: `models/Product.js`
- Added: `routes/shop.js`, `routes/admin.js`
- Added: `middleware/logger.js`, `middleware/requireAdmin.js`
- Added: `views/index.ejs`, `views/product.ejs`, `views/404.ejs`, `views/500.ejs`
- Added: `views/partials/header.ejs`, `footer.ejs`, `card.ejs`, `messages.ejs`, `adminbar.ejs`
- Added: `views/admin/login.ejs`, `products.ejs`, `form.ejs`
- Moved: `styles.css` and `assets/` into `public/` (new styles added at the end of `styles.css`)
- Removed: `index.html`, `product.html`, `sunglasses.html`
- Changed: `README.md`
- Added: `FA24-BCS-033-final.pdf`

## AI tools used

Claude
