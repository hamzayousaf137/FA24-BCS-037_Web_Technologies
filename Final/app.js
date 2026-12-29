require('dotenv').config();
const path = require('path');
const express = require('express');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the template engine; templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CSS, JS and images are served directly from public/
app.use(express.static(path.join(__dirname, 'public')));

// Home page
app.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

// Every URL starting with /products is handled in routes/products.js
app.use('/products', productRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
