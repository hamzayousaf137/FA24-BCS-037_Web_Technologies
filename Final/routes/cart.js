const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const { Q, T, SHIPPING } = require('../config');
const router = express.Router();

// GET /cart
router.get('/', async (req, res) => {
  const cart = req.session.cart || [];

  // One query for all products in the cart
  const products = await Product.find({ _id: { $in: cart.map((i) => i.productId) } });

  // Join each cart entry with its product and work out the line total
  const items = cart
    .map((i) => {
      const product = products.find((p) => p.id === i.productId);
      return product && { product, qty: i.qty, lineTotal: product.price * i.qty };
    })
    .filter(Boolean);

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shipping = subtotal >= T ? 0 : SHIPPING;

  res.render('cart', {
    title: 'Cart',
    items,
    subtotal,
    shipping,
    total: subtotal + shipping,
    remaining: T - subtotal, // amount still needed for free shipping
  });
});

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
