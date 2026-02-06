const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Ecommerce_client',
  password: 'hema',
  port: 5432,
});

class ProductModel {
  static async findAll() {
    const result = await pool.query('SELECT * FROM products ORDER BY id ASC');
    return result.rows;
  }

  static async findById(id) {
    const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
    return result.rows[0];
  }

  static async create(data) {
    const { name, price, description, image_url } = data;
    const result = await pool.query(
      'INSERT INTO products (name, price, description, image_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [name, price, description, image_url]
    );
    return result.rows[0];
  }
}

module.exports = ProductModel;