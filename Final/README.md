# Lab Final: MyShop with Express and MongoDB

- **Name:** Hafiz Muhammad Hamza Yousaf
- **Roll number:** FA24-BCS-037
- **Reference site (from Assignment 2):** Daraz, https://www.daraz.pk
- **Styling:** Bootstrap 5 and my own CSS

## Personal numbers

| Number | Formula | Value |
|---|---|---|
| N | last two digits of roll number | 37 |
| P (products seeded) | (N mod 5) + 8 | 10 |
| Q (max quantity per product) | (N mod 5) + 3 | 5 |
| T (free shipping from) | N x 100 | Rs. 3700 |

## How to run

MongoDB must be running. Create a `.env` file in this folder (see `.env.example`).

| Variable | Meaning |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | long random text used to sign the session cookie |
| `PORT` | optional, default 3000 |

```
npm install
npm run seed
npm start
```

Then open http://localhost:3000

## Routes

| Method | Route | What it does |
|---|---|---|
| GET | `/` | Home page with all products |
| GET | `/products` | Redirects to the first product |
| GET | `/products/:id` | Product page, or 404 "Product not found" |
| GET | `/cart` | Cart with subtotal, shipping and grand total |
| POST | `/cart/add/:id` | Adds a product to the cart |
| POST | `/cart/update/:id` | Changes the quantity (0 or less removes) |
| POST | `/cart/remove/:id` | Removes one product |
| POST | `/cart/clear` | Empties the cart |

Any other URL shows a 404 page. Server errors show a generic 500 page.

## Files changed from the baseline

**Added**
- `app.js`, `config.js`, `seed.js`
- `package.json`, `package-lock.json`, `.gitignore`, `.env.example`
- `models/Product.js`
- `routes/shop.js`, `routes/products.js`, `routes/cart.js`
- `middleware/locals.js`, `middleware/requestLogger.js`
- `views/index.ejs`, `views/product.ejs`, `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`
- `FA24BCS-037-final.pdf`

**Moved**
- `style.css` to `public/css/style.css`
- `script.js` to `public/js/script.js`
- the 8 product images to `public/images/`

**Changed**
- `README.md`

**Removed**
- `index.html` and `product.html` (converted to `views/index.ejs` and `views/product.ejs`)
- `FA24_BCS_037_Assignment_02.pdf` (the original is still in the Assignment 2 folder)

## AI tools used

- Claude (Anthropic)
