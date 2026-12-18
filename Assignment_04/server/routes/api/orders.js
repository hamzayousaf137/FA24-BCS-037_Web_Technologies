const express = require('express');
const router = express.Router();
const Order = require('../../models/Order');
const Product = require('../../models/Product');
const userAuth = require('../../middlewares/userAuth');

// @route   POST api/orders
// @desc    Place an order. Body: { items: [{ productId, quantity }], shippingInfo: { name, email, phone, address } }
//          Prices come from the database, never from the browser.
// @access  Private (only a logged-in user, because of userAuth)
router.post('/', userAuth, async (req, res) => {
  try {
    const { items, shippingInfo } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ msg: 'Your cart is empty' });
    }
    if (!shippingInfo || !shippingInfo.name || !shippingInfo.email || !shippingInfo.phone || !shippingInfo.address) {
      return res.status(400).json({ msg: 'Name, email, phone and address are required' });
    }

    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const quantity = parseInt(item.quantity);
      if (!quantity || quantity < 1 || quantity > 99) {
        return res.status(400).json({ msg: 'Quantity must be between 1 and 99' });
      }

      const product = await Product.findById(item.productId).catch(() => null);
      if (!product) {
        return res.status(400).json({ msg: 'A product in your cart no longer exists' });
      }

      orderItems.push({ product: product._id, quantity, price: product.price });
      total += product.price * quantity;
    }

    const order = await Order.create({
      user: req.user.id, // the order is tied to the logged-in user
      items: orderItems,
      total,
      shippingInfo: {
        name: shippingInfo.name,
        email: shippingInfo.email,
        phone: shippingInfo.phone,
        address: shippingInfo.address
      }
    });

    res.status(201).json(order);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET api/orders
// @desc    The logged-in user's own orders, newest first
// @access  Private
router.get('/', userAuth, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort('-createdAt');
    res.json(orders);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
