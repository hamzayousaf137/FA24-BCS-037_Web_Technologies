const express = require('express');
const router = express.Router();

// "Product Detail" link in the header
router.get('/', (req, res) => {
  res.redirect('/products/1');
});

// GET /products/:id  (real data comes from MongoDB in Task 3)
router.get('/:id', (req, res) => {
  res.render('product', { title: 'Product Detail' });
});

module.exports = router;
