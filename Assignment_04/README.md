# Assignment 4

Same reference site as Assignment 2.

## How to run

You need Node.js and MongoDB (running on your computer). Full steps are in [server/README.md](server/README.md).

```bash
cd server
npm install
node seed.js     # puts the 8 products in the database (once)
npm start        # open http://localhost:5000
```

The server also serves the `frontend/` folder, so the website and the API use the same address.

## Folders

- `server/` - the backend (Express + MongoDB + JWT login)
- `frontend/` - the website from Assignment 3, now using the API instead of `products.json`

## API

| Method | Path | Login needed | What it does |
|---|---|---|---|
| GET | `/api/products` | no | all products from the database |
| GET | `/api/products/:id` | no | one product (404 if not found) |
| POST | `/api/auth/register` | no | create an account (201), password is hashed |
| POST | `/api/auth/login` | no | log in, returns a token |
| GET | `/api/auth/me` | yes | the logged-in user |
| POST | `/api/orders` | yes | place an order for the logged-in user (201) |
| GET | `/api/orders` | yes | my orders |

Protected routes need the header `x-auth-token: <token>`.
