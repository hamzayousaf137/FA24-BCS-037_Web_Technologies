const jwt = require('jsonwebtoken');
const config = require('config');

// Custom middleware 2: the auth check. It protects a route so only a logged-in user can use it.
// The browser sends the token in the "x-auth-token" header.
module.exports = function (req, res, next) {
  const token = req.header('x-auth-token');

  // no token -> 401 Unauthorized
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // check the signature and the expiry date of the token
    const decoded = jwt.verify(token, config.get('jwtSecret'));
    req.user = decoded.user; // { id }
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
