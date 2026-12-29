// Makes flash messages available to every view, once
module.exports = (req, res, next) => {
  res.locals.flash = {
    success: req.flash('success'),
    error: req.flash('error'),
  };
  next();
};
