const express = require('express');
const router = express.Router();
const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Ecommerce_client',
  password: 'hema',
  port: 5432,
});

const isAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: "Please log in to add items to cart" });
};

router.get('/', isAuthenticated, async (req, res) => {
  
  const user_id = 1; 
  try {
    const result = await pool.query(
      `SELECT ci.id, p.name, p.price, ci.quantity, p.id AS product_id
       FROM cart_items ci
       JOIN carts c ON ci.cart_id = c.id
       JOIN products p ON ci.product_id = p.id
       WHERE c.user_id = $1`, 
      [user_id]
    );

    console.log("📦 Cart items sent to frontend:", result.rows.length);


    res.json(result.rows);
  } catch (err) {
    console.error("database error", err);
    res.status(500).json({ message: "Error fetching cart" });
  }
});

router.post('/add', isAuthenticated, async (req, res) => {
  const { product_id, quantity } = req.body;
  const user_id = req.user.id; 

  try {
    const cartResult = await pool.query(
      'INSERT INTO carts (user_id) VALUES ($1) ON CONFLICT (user_id) DO UPDATE SET user_id = EXCLUDED.user_id RETURNING id', 
      [user_id]
    );
    const cartId = cartResult.rows[0].id;
    await pool.query(
      'INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1, $2, $3) ON CONFLICT (cart_id, product_id) DO UPDATE SET quantity = cart_items.quantity + $3',
      [cartId, product_id, quantity || 1]
    );

    res.status(200).json({ message: "Added to cart successfully" });
  } catch (err) {
    console.error("Cart Error:", err);
    res.status(500).json({ message: "Server error updating cart" });
  }

});

module.exports = router;