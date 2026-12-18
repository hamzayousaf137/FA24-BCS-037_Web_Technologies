# server/

The backend of Assignment 4: Node.js + Express + MongoDB (Mongoose).

## Database it expects

A **MongoDB** server running on your computer at `mongodb://127.0.0.1:27017`
(install MongoDB Community Server, or use a free MongoDB Atlas cluster).
The database name is `web-tech-assignment-4`. It is created automatically.
The address is set in `config/default.json` (`mongoURI`).

To use another database or port, set environment variables instead of editing the file:

```bash
NODE_SHOP_MONGO_URI="mongodb://user:pass@host:27017/mydb" NODE_SHOP_PORT=4000 npm start
```

## How to run

```bash
npm install      # install the packages
node seed.js     # fill the database with the 8 products (run once; it deletes old products)
npm start        # server on http://localhost:5000  (or: npm run dev, which restarts on every change)
```

Open <http://localhost:5000> for the website and <http://localhost:5000/api/products> for the raw JSON.

## Folder structure

```text
server/
├── server.js            entry point: middleware order, routes, 404
├── seed.js              inserts the 8 sample products
├── config/              default.json + environment variable names
├── middlewares/
│   ├── logger.js        prints every request (custom middleware)
│   └── userAuth.js      checks the JWT token (custom middleware, protects routes)
├── models/              User, Product, Order (Mongoose schemas)
└── routes/api/          products.js, auth.js, orders.js
```

## Status codes used

| Code | Where |
|---|---|
| 200 | successful GET, successful login |
| 201 | account created, order created |
| 400 | missing or wrong data (empty cart, short password, email already used, wrong login) |
| 401 | no token or a wrong / expired token |
| 404 | product not found, unknown API address |
| 500 | unexpected server error |
