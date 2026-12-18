// Custom middleware 1: prints "METHOD url" for every request that reaches the API
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.protocol}://${req.get('host')}${req.originalUrl}`);
  next();
};

module.exports = logger;
