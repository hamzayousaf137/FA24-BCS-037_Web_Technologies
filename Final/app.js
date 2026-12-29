require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const shopRoutes = require('./routes/shop');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the template engine; templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CSS, JS and images are served directly from public/
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', shopRoutes);
app.use('/products', productRoutes);

// Catch-all 404: reached only if nothing above answered
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page not found', message: 'Page not found' });
});

// Error handler: the 4 parameters make it an error middleware. Registered last.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('500', { title: 'Error' });
});

// Connect to MongoDB first, start the server only if it works
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Could not connect to MongoDB:', err.message);
    process.exit(1);
  });
