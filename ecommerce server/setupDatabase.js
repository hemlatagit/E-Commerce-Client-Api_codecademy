const { Pool } = require('pg');
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'Ecommerce_client', 
  password: 'hema',
  port: 5432,
});

const createTables = async () => {
  try {
    console.log("Connecting to database...");
    const usersTableStmt = `
      CREATE TABLE IF NOT EXISTS users (
        id          INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
        email       VARCHAR(50) UNIQUE NOT NULL,
        password    TEXT,
        firstname   VARCHAR(50),
        lastname    VARCHAR(50),
        google      JSON,
        facebook    JSON
      );
    `;

  
    const productsTableStmt = `
      CREATE TABLE IF NOT EXISTS products (
        id          INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
        name        VARCHAR(100) NOT NULL,
        price       BIGINT NOT NULL,
        description TEXT NOT NULL,
        image_url   TEXT
      );
    `;

    
    const cartsTableStmt = `
      CREATE TABLE IF NOT EXISTS carts (
        id          INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
        userId      INT NOT NULL,
        modified    DATE NOT NULL,
        created     DATE NOT NULL,
        FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
      );
    `;

    const cartItemsTableStmt = `
      CREATE TABLE IF NOT EXISTS cartItems (
        id          INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
        cartId      INT NOT NULL,
        productId   INT NOT NULL,
        qty         INT NOT NULL,
        FOREIGN KEY (cartId) REFERENCES carts(id) ON DELETE CASCADE,
        FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE
      );
    `;

    
    const ordersTableStmt = `
      CREATE TABLE IF NOT EXISTS orders (
        id          INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
        total       INT NOT NULL,
        status      VARCHAR(50) NOT NULL,
        userId      INT NOT NULL,
        created     TIMESTAMP NOT NULL,
        modified    TIMESTAMP NOT NULL,
        FOREIGN KEY (userId) REFERENCES users(id)
      );
    `;
    const orderItemsTableStmt = `
      CREATE TABLE IF NOT EXISTS orderItems (
        id          INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY NOT NULL,
        orderId     INT NOT NULL,
        productId   INT NOT NULL,
        qty         INT NOT NULL,
        price       INT NOT NULL,
        name        VARCHAR(100),
        FOREIGN KEY (orderId) REFERENCES orders(id) ON DELETE CASCADE
      );
    `;

    await pool.query(usersTableStmt);
    await pool.query(productsTableStmt);
    await pool.query(cartsTableStmt);
    await pool.query(cartItemsTableStmt);
    await pool.query(ordersTableStmt);
    await pool.query(orderItemsTableStmt);

    console.log("SUCCESS: All 6 tables created in Ecommerce_client database.");

  } catch (err) {
    console.error("ERROR CREATING TABLES:", err);
  } finally {
    await pool.end(); 
    console.log("Connection closed.");
  }
};

createTables();



