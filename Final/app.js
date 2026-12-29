require('dotenv').config();
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const setLocals = require('./middleware/locals');
const requestLogger = require('./middleware/requestLogger');
const cartRoutes = require('./routes/cart');
const shopRoutes = require('./routes/shop');
const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS is the template engine; templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// First in line, so that every request is logged
app.use(requestLogger);

// CSS, JS and images are served directly from public/
app.use(express.static(path.join(__dirname, 'public')));

// Read data sent by HTML forms into req.body
app.use(express.urlencoded({ extended: false }));

// Server-side session; the browser only gets an ID in a cookie
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 60 * 60 * 1000 }, // 1 hour
  })
);
app.use(flash());
app.use(setLocals);

// Routes
app.use('/', shopRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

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
