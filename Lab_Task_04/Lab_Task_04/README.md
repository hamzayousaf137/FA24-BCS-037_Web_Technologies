# Lab Task 4 - Your First API Endpoint

Name: Hafiz Muhammad Hamza Yousaf | Roll No: FA24-BCS-037 | Course: CSC336 Web Technologies

A small version of Assignment 4: a server with **exactly one route**, `GET /api/products`, and one page that fetches it.
Same folders and same way of coding as Assignment 4 (`server/` + `frontend/`).

## How to run

```bash
cd server
npm install
npm start        # open http://localhost:5000
```

- Page: <http://localhost:5000>
- Raw JSON: <http://localhost:5000/api/products>

No database is needed: the 6 products are a hardcoded array in `server/routes/api/products.js`
(a database is optional in this lab, required in Assignment 4).

## Folders

```text
server/
├── server.js              entry point: middleware order, the one route, 404 for /api
├── config/                port (default 5000) + environment variable name
├── middlewares/logger.js  prints every request (custom middleware)
└── routes/api/products.js GET /api/products -> array of 6 products, status 200
frontend/
├── index.html             the page
├── css/style.css
├── js/main.js             menu, message box, price format, fetch("/api/products")
├── js/shop.js             builds the product cards
└── images/                6 product pictures
```
