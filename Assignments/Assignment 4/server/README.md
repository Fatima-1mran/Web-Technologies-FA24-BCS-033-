# Server

## What you need

- Node.js 18 or newer
- MongoDB Community Server running locally on port 27017 (database `rayban_shop`, created automatically), or a MongoDB Atlas connection string

## How to run

Run these inside the `server` folder:

```
npm install
copy .env.example .env
npm run seed
npm start
```

(On Linux or macOS use `cp` instead of `copy`.)

Then open http://localhost:3000

`npm run seed` fills the `products` collection with the 9 products. Run it once, before the first start.

## Environment variables (`.env`)

| Name | Meaning |
| --- | --- |
| `PORT` | Server port (keep 3000, the frontend uses it) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign login tokens |

## API

| Method | Route | Login needed | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/products` | No | 200 | 500 |
| GET | `/api/products/:id` (e.g. `/api/products/rb2236`) | No | 200 | 404 |
| POST | `/api/auth/register` | No | 201 | 400, 409 |
| POST | `/api/auth/login` | No | 200 | 400, 401 |
| POST | `/api/orders` | Yes (`Authorization: Bearer <token>`) | 201 | 400, 401 |

Collections: `products`, `users` (passwords stored only as bcrypt hashes), `orders` (linked to the user).

Custom middleware: `middleware/logger.js` (request log) and `middleware/auth.js` (token check).

## Pages (HTML rendered with EJS)

`/`, `/sunglasses`, `/products/:id`, `/cart`, `/checkout`, `/login`, `/register`

Folders: `routes/` (URLs), `controllers/` (logic), `views/` (templates), `models/`, `middleware/`.
