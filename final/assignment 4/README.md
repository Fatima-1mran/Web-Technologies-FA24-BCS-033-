# Assignment 4 - A Real Backend: API, Database, and Login

**Same reference site as Assignment 2** (Ray-Ban Global, https://www.ray-ban.com/global)

## Folders

- `server/` - Express + MongoDB backend (how to run it: `server/README.md`)
- `server/views/` - the pages, built by Express with EJS
- `client/` - CSS, browser JavaScript and images

## Frontend changes from Assignment 3

- `products.json` removed. Product data is in MongoDB.
- The HTML pages are now EJS views. Express fills in the products and sends the finished HTML.
- New pages: `/login`, `/register` (open them with the user icon in the header).
- The cart, login, register and checkout still call the REST API with `fetch`.
