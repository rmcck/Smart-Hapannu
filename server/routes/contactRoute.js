const express = require('express');
const router = express.Router();
const { sendMail } = require('../controllers/sentMail');
const cors = require('cors');

router.use(cors({
  credentials: true,
  origin: 'http://localhost:5173'
}));

router.post('/', sendMail);

module.exports = router;
