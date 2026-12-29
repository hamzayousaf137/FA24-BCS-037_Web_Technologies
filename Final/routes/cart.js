const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { Q } = require('../config');
const router = express.Router();

// POST /cart/add/:id
router.post('/add/:id', async (req, res) => {
  const { id } = req.params;
  const back = req.get('referer') || '/';
  const qty = Number(req.body?.qty || 1); // cards send no qty, so it is 1

  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;
  if (!product) {
    req.flash('error', 'Product not found');
    return res.redirect(back);
  }
  if (product.stock < 1) {
    req.flash('error', `${product.name} is out of stock`);
    return res.redirect(back);
  }
  if (!Number.isInteger(qty) || qty < 1) {
    req.flash('error', 'Quantity must be a whole number of 1 or more');
    return res.redirect(back);
  }

  const cart = req.session.cart || [];
  const item = cart.find((i) => i.productId === id);
  const newQty = (item ? item.qty : 0) + qty;
  const limit = Math.min(Q, product.stock);

  if (newQty > limit) {
    req.flash('error', `Limit is ${limit} for ${product.name}. Nothing was added.`);
    return res.redirect(back);
  }

  if (item) item.qty = newQty;
  else cart.push({ productId: id, qty });
  req.session.cart = cart;

  req.flash('success', `${product.name} added to cart`);
  res.redirect(back); // post/redirect/get
});

module.exports = router;
