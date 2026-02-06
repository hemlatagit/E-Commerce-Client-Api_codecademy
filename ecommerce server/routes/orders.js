const express = require('express');
const router = express.Router();
const { Pool } = require('pg');
const pool = new Pool();

router.post('/checkout', async (req, res) => {
  const user_id = req.user.id;
  try {
    
    const items = await pool.query(
      `SELECT p.id, p.price, ci.quantity 
       FROM cart_items ci 
       JOIN carts c ON ci.cart_id = c.id 
       JOIN products p ON ci.product_id = p.id 
       WHERE c.user_id = $1`, [user_id]
    );

    if (items.rows.length === 0) return res.status(400).json({ message: "Cart is empty" });
    const total = items.rows.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const order = await pool.query(
      'INSERT INTO orders (user_id, total_price) VALUES ($1, $2) RETURNING id',
      [user_id, total]
    );
    const orderId = order.rows[0].id;

    for (let item of items.rows) {
      await pool.query(
        'INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES ($1, $2, $3, $4)',
        [orderId, item.id, item.quantity, item.price]
      );
    }
    await pool.query('DELETE FROM cart_items WHERE cart_id = (SELECT id FROM carts WHERE user_id = $1)', [user_id]);

    res.status(200).json({ message: "Order placed!", orderId });
  } catch (err) {
    res.status(500).json({ message: "Checkout failed" });
  }
});

module.exports = router;