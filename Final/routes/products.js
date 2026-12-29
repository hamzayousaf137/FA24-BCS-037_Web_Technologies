const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const router = express.Router();

function productNotFound(res) {
  res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
}

// "Product Detail" link in the header: open the first product
router.get('/', async (req, res) => {
  const first = await Product.findOne();
  if (!first) return productNotFound(res);
  res.redirect(`/products/${first._id}`);
});

// GET /products/:id
router.get('/:id', async (req, res) => {
  const { id } = req.params;

  // "abc" is not a valid ObjectId, so do not even query the database
  if (!mongoose.isValidObjectId(id)) return productNotFound(res);

  const product = await Product.findById(id);
  if (!product) return productNotFound(res); // valid ID, but no such product

  res.render('product', { title: product.name, product });
});

module.exports = router;
