// Prints method, URL, status code and time, after the response has been sent
module.exports = (req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} - ${Date.now() - start} ms`);
  });
  next();
};
