// Fills the database with the 8 products. Run it once:  node seed.js
// WARNING: it deletes all products first (users and orders are not touched).
const mongoose = require('mongoose');
const config = require('config');
const Product = require('./models/Product');

const MONGO_URI = config.get('mongoURI');

const products = [
  { name: 'Headphones', price: 2500, image: 'images/Black_headphones.jpg', description: 'Comfortable wireless headphones with clear sound and long battery life.' },
  { name: 'Smart Watch', price: 6000, image: 'images/Smartwatch.jpg', description: 'Smart watch with step counter, heart rate monitor and phone notifications.' },
  { name: 'Backpack', price: 3200, image: 'images/Laptop_backpack.jpg', description: 'Strong laptop backpack with padded straps and extra pockets.' },
  { name: 'Sneakers', price: 4500, image: 'images/Sneakers.jpg', description: 'Light and comfortable sneakers for walking and daily use.' },
  { name: 'Sunglasses', price: 1800, image: 'images/Sunglasses.jpg', description: 'Stylish sunglasses with UV protection.' },
  { name: 'Water Bottle', price: 900, image: 'images/Water_bottle.jpg', description: 'Steel water bottle that keeps drinks cold for 12 hours.' },
  { name: 'Keyboard', price: 3800, image: 'images/Keyboard.jpg', description: 'Full size keyboard with quiet keys.' },
  { name: 'Mouse', price: 1200, image: 'images/Wireless_mouse.jpg', description: 'Wireless mouse with a smooth sensor and long battery life.' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB for seeding...');

    await Product.deleteMany({});
    await Product.create(products);

    console.log(`Seeded ${products.length} products.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
