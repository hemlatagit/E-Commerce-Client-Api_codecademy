const express = require('express');
const app = express();
const loaders = require('./loaders'); 
const authRouter = require('./routes/auth');
const productsRouter = require('./routes/products');
const { PORT } = require('./config');
const cartRouter = require('./routes/cart');
const orderRouter = require('./routes/orders');

async function startServer() {
  
  await loaders(app); 
  app.use((req, res, next) => {
    if (!req.session) {
      console.log(" SESSION ERROR: Session is NOT attached to the request!");
    }
    next();
  });

  app.use('/api/auth', authRouter);
 app.use('/api/products', productsRouter);
 app.use('/api/cart', cartRouter);
 app.use('/api/orders', orderRouter);

  app.use((err, req, res, next) => {
    console.error("Global Error:", err.stack);
    res.status(500).send('Something broke!');
  });

  app.listen(PORT, () => {
    console.log(` Server actually running on port ${PORT}`);
  });
}

startServer();