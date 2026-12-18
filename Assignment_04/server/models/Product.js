const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  // path of the picture inside the frontend folder, for example "images/Keyboard.jpg"
  image: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
