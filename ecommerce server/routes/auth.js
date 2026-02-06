const express = require('express');
const router = express.Router();
const passport = require('passport');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Ecommerce_client',
  password: 'hema',
  port: 5432,
});

router.get('/logged_in', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ loggedIn: true, user: req.user });
  } else {
    res.json({ loggedIn: false, user: null });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkUser = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (checkUser.rows.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const newUser = await pool.query(
      'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
      [email, hashedPassword]
    );
    res.status(201).json({ message: "User created!", user: newUser.rows[0] });
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ message: "Registration failed" });
  }
});

router.post('/login', (req, res, next) => {
  passport.authenticate('local', (err, user, info) => {
    if (err) {
      console.error("Passport System Error:", err);
      return res.status(500).json({ message: "Internal Server Error" });
    }
    if (!user) {
      return res.status(401).json({ message: info ? info.message : "Invalid credentials" });
    }
    req.logIn(user, (err) => {
      if (err) {
        console.error("Session Error:", err);
        return res.status(500).json({ message: "Could not establish session" });
      }
      return res.json({ message: "Logged in successfully", user: { id: user.id, email: user.email } });
    });
  })(req, res, next);
});

router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid'); 
    res.json({ message: "Logged out" });
  });
});

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: 'http://localhost:3000/login' }), (req, res) => {
  res.redirect('http://localhost:3000/');
});

module.exports = router;