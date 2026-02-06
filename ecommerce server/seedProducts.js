const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres', host: 'localhost', database: 'Ecommerce_client', password: 'hema', port: 5432,
});

const seed = async () => {
  try {
    const query = `
      INSERT INTO products (name, price, description, image_url)
      VALUES 
      ('Running Shoes', 89, 'High-quality breathable sneakers', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff'),
      ('Smart Watch', 199, 'Track your fitness and notifications', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30'),
      ('Wireless Headphones', 150, 'Noise-canceling over-ear headphones', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e')
    `;
    await pool.query(query);
    console.log("SUCCESS: Products added to store!");
  } catch (err) {
    console.error("Error seeding products:", err);
  } finally {
    await pool.end();
  }
};

seed();