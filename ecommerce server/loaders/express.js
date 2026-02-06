const express = require('express');
const cors = require('cors');
const session = require('express-session');

module.exports = async (app) => {
  app.use(cors({
    origin: 'http://localhost:3000', 
    credentials: true
  }));

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'hema_ecommerce_secret_123', 
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: false, 
      maxAge: 24 * 60 * 60 * 1000 
    }
  }));


  return app;
};