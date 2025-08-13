const express = require('express');
const router = express.Router();
const cors = require('cors');
const { test, registerUser, loginUser } = require('../controllers/authController');

// Middleware for this router
router.use(cors({
  credentials: true,
  origin: 'http://localhost:5173'  // React frontend URL
}));

// Routes
router.get('/', test);
router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;
