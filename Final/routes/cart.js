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

  // Drop items whose product was deleted from the database
  const stillExists = cart.filter((i) => products.some((p) => p.id === i.productId));
  if (stillExists.length < cart.length) {
    req.session.cart = stillExists;
    // the badge was counted before the item was dropped, so count again
    res.locals.cartCount = stillExists.reduce((sum, i) => sum + i.qty, 0);
    // res.locals, so that the message shows on this page, not the next one
    res.locals.flash.error.push('A product is no longer available and was removed from your cart');
  }

  // Join each cart entry with its product and work out the line total
  const items = stillExists.map((i) => {
      const product = products.find((p) => p.id === i.productId);
      return { product, qty: i.qty, lineTotal: product.price * i.qty };
    });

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

// Remove one product from the session cart
function removeFromCart(req, id) {
  req.session.cart = (req.session.cart || []).filter((i) => i.productId !== id);
}

// POST /cart/update/:id
router.post('/update/:id', async (req, res) => {
  const { id } = req.params;
  const item = (req.session.cart || []).find((i) => i.productId === id);
  if (!item) return res.redirect('/cart');

  const text = String(req.body?.qty ?? '').trim();
  const qty = Number(text);
  if (text === '' || !Number.isInteger(qty)) {
    req.flash('error', 'Quantity must be a whole number');
    return res.redirect('/cart');
  }

  // 0 or less removes the item
  if (qty <= 0) {
    removeFromCart(req, id);
    req.flash('success', 'Item removed from cart');
    return res.redirect('/cart');
  }

  const product = await Product.findById(id);
  if (!product) return res.redirect('/cart'); // the cart page drops it and says so

  const limit = Math.min(Q, product.stock);
  if (qty > limit) {
    req.flash('error', `Limit is ${limit} for ${product.name}. Quantity not changed.`);
  } else {
    item.qty = qty;
    req.flash('success', `${product.name} quantity updated`);
  }
  res.redirect('/cart');
});

// POST /cart/remove/:id
router.post('/remove/:id', (req, res) => {
  removeFromCart(req, req.params.id);
  req.flash('success', 'Item removed from cart');
  res.redirect('/cart');
});

// POST /cart/clear
router.post('/clear', (req, res) => {
  req.session.cart = [];
  req.flash('success', 'Cart cleared');
  res.redirect('/cart');
});

module.exports = router;
