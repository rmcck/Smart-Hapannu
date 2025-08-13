const express = require('express');
const dotenv = require('dotenv').config();
const cors = require('cors');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Database connected'))
  .catch(err => console.error('❌ Database connection error:', err));

const app = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(cors({
  credentials: true,
  origin: 'http://localhost:5173'
}));
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/contact', require('./routes/contactRoute')); // Contact form route
app.use('/auth', require('./routes/authRoute')); // Your auth route

// Start server
app.listen(port, () => console.log(`🚀 Server is running on port ${port}`));
