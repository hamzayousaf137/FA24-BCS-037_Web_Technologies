const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const config = require('config');
const User = require('../../models/User');
const userAuth = require('../../middlewares/userAuth');

const MIN_PASSWORD_LENGTH = 8;

// Create a token that contains the user id. It is valid for 10 hours (36000 seconds).
function makeToken(user) {
  return jwt.sign(
    { user: { id: user.id } },
    config.get('jwtSecret'),
    { expiresIn: 36000 }
  );
}

// What we send back about a user (never the password hash)
function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email };
}

// @route   POST api/auth/register
// @desc    Create an account and log in
// @access  Public
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: 'Name, email and password are required' });
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ msg: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long` });
    }
    if (await User.findOne({ email: email.trim().toLowerCase() })) {
      return res.status(400).json({ msg: 'That email is already registered' });
    }

    // hash the password: bcrypt adds a random "salt" and scrambles it, so it cannot be read back
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword });
    res.status(201).json({ token: makeToken(user), user: publicUser(user) }); // 201 Created
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   POST api/auth/login
// @desc    Log in and get a token
// @access  Public
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = email && (await User.findOne({ email: email.trim().toLowerCase() }));
    // compare the typed password with the saved hash
    if (!user || !password || !(await bcrypt.compare(password, user.password))) {
      return res.status(400).json({ msg: 'Invalid email or password' });
    }

    res.json({ token: makeToken(user), user: publicUser(user) });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// @route   GET api/auth/me
// @desc    Who am I? (needs a valid token)
// @access  Private
router.get('/me', userAuth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });
    res.json(publicUser(user));
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
