const express = require('express');
const router = express.Router();
const ProductModel = require('../models/Product');

const isAdmin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: "Admin access required" });
  }
};

router.get('/products', (req, res) => {
  res.json({ message: "Admin products route is working!" });
});

router.post('/products', isAdmin, async (req, res) => {
  try {
    const newProduct = await ProductModel.create(req.body);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: "Error adding product" });
  }
});

module.exports = router;