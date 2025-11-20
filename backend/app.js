const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Security Config
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Origin, Accept, Content-Type, X-Requested-with, Authorization");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS, PATCH, PUT");
  next();
});

// Session Configuration
const secretKey = 'EduMaster2024';
app.use(session({
  secret: secretKey,
  resave: false,
  saveUninitialized: true
}));

// Database Connection
mongoose.connect('mongodb://127.0.0.1/EduMasterDB', { useNewUrlParser: true, useUnifiedTopology: true });

// Routes
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

module.exports = app;
