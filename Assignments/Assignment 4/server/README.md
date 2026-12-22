# Assignment 4 — Backend (`server/`)

## What this is
A real REST API backend built with **Node.js + Express**, connected to a **MongoDB** database. It replaces the static `products.json` file from Assignment 3 and adds real user accounts (registration, login, hashed passwords, JWT authentication) and orders.

## Database expected
**MongoDB** (Community Server), running locally at `mongodb://127.0.0.1:27017`, database name `assignment4`.
Collections used:
- `products` — product documents (seeded automatically from `seed-data/products.json` on first start)
- `users` — registered accounts (passwords stored as bcrypt hashes, never plain text)
- `orders` — orders placed by logged-in users

## How to run

1. **Start MongoDB** (if it is not already running):
   ```powershell
   mongod --dbpath C:\path\to\your\mongodb\data
   ```
   Or use `net start MongoDB` if MongoDB is installed as a service.

2. **Install dependencies** (run once inside this `server/` folder):
   ```powershell
   npm install
   ```

3. **Configure** (optional): copy `.env.example` to `.env` and adjust `PORT`, `MONGO_URI`, `DB_NAME` or `JWT_SECRET` if needed. The defaults work with a local MongoDB.

4. **Start the server**:
   ```powershell
   npm start
   ```
   The API is then available at `http://localhost:3000/api`.

## API endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/api/products` | List all products | No |
| GET | `/api/products/:id` | Single product details | No |
| POST | `/api/auth/register` | Register (password hashed with bcrypt) | No |
| POST | `/api/auth/login` | Login, returns a JWT token | No |
| POST | `/api/orders` | Create an order from the current cart | **Yes** (Bearer token) |

## Custom middleware
- `middleware/logger.js` — request logger: logs timestamp, method, URL, status code and response time for every request.
- `middleware/auth.js` — JWT auth check: protects `POST /api/orders` (returns 401 without a valid token).

## Notes
- Passwords are hashed with `bcryptjs` (10 salt rounds) — never stored in plain text.
- Sessions are token-based: a JWT is issued on register/login and sent by the frontend as `Authorization: Bearer <token>`.
- On first start, products are seeded from Assignment 3's `products.json` so the frontend has data immediately.
