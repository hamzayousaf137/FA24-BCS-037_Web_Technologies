require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

// Roll no FA24-BCS-037: N = 37, P = (37 mod 5) + 8 = 10 products
const products = [
  { name: 'Headphones', price: 2500, category: 'Electronics', image: '/images/Black_headphones.jpg', description: 'Comfortable wireless headphones with clear sound and long battery life.' },
  { name: 'Smart Watch', price: 6000, category: 'Electronics', image: '/images/Smartwatch.jpg', description: 'Smart watch with step counter, heart rate display and call alerts.' },
  { name: 'Backpack', price: 3200, category: 'Accessories', image: '/images/Laptop_backpack.jpg', description: 'Water resistant backpack with a padded laptop compartment.' },
  { name: 'Sneakers', price: 4500, category: 'Fashion', image: '/images/Sneakers.jpg', description: 'Lightweight sneakers with a cushioned sole for daily wear.' },
  { name: 'Sunglasses', price: 1800, category: 'Fashion', image: '/images/Sunglasses.jpg', description: 'UV protected sunglasses with a strong, light frame.' },
  { name: 'Water Bottle', price: 900, category: 'Accessories', image: '/images/Water_bottle.jpg', description: 'Reusable bottle that is easy to carry and clean.' },
  { name: 'Keyboard', price: 3800, category: 'Electronics', image: '/images/Keyboard.jpg', description: 'Full size keyboard with soft and quiet keys.' },
  { name: 'Mouse', price: 1200, category: 'Electronics', image: '/images/Wireless_mouse.jpg', description: 'Wireless mouse with smooth tracking and a USB receiver.', stock: 3 },
  { name: 'Studio Headphones', price: 3500, category: 'Electronics', image: '/images/Black_headphones.jpg', description: 'Over ear headphones with deep bass for music and editing.' },
  { name: 'Travel Backpack', price: 4200, category: 'Accessories', image: '/images/Laptop_backpack.jpg', description: 'Large backpack with extra pockets for short trips.', stock: 0 },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({}); // remove old products, so no duplicates
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
