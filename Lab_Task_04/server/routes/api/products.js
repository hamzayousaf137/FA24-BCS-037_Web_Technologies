const express = require('express');
const router = express.Router();

// A hardcoded array of products (no database in this lab).
// "image" is the path of the picture inside the frontend folder.
const products = [
  { id: 1, name: 'Headphones', price: 2500, image: 'images/Black_headphones.jpg', description: 'Comfortable wireless headphones with clear sound and long battery life.' },
  { id: 2, name: 'Smart Watch', price: 6000, image: 'images/Smartwatch.jpg', description: 'Smart watch with step counter, heart rate monitor and phone notifications.' },
  { id: 3, name: 'Backpack', price: 3200, image: 'images/Laptop_backpack.jpg', description: 'Strong laptop backpack with padded straps and extra pockets.' },
  { id: 4, name: 'Sneakers', price: 4500, image: 'images/Sneakers.jpg', description: 'Light and comfortable sneakers for walking and daily use.' },
  { id: 5, name: 'Sunglasses', price: 1800, image: 'images/Sunglasses.jpg', description: 'Stylish sunglasses with UV protection.' },
  { id: 6, name: 'Water Bottle', price: 900, image: 'images/Water_bottle.jpg', description: 'Steel water bottle that keeps drinks cold for 12 hours.' }
];

// @route   GET api/products
// @desc    Get all products
// @access  Public
router.get('/', (req, res) => {
  res.status(200).json(products); // 200 OK + the array as JSON
});

module.exports = router;
