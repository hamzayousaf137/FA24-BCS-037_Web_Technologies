const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

// Home page: all products from the database
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.render('index', { title: 'Home', products });
});

module.exports = router;
