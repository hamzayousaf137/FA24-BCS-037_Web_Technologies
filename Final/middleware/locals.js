// Runs before every route: cart badge count and flash messages for the header
module.exports = (req, res, next) => {
  const cart = req.session.cart || [];
  res.locals.cartCount = cart.reduce((sum, item) => sum + item.qty, 0); // total quantity
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error'), // reading removes them, so they show only once
  };
  next();
};
