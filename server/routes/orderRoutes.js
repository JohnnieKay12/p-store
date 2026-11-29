const express = require('express');
const rateLimit = require('express-rate-limit');
const { createOrder } = require('../controllers/orderController');

const router = express.Router();

const orderLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 order requests per 15 mins
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many order requests from this device. Please try again in 15 minutes.',
  },
});

router.post('/', orderLimiter, createOrder);

module.exports = router;
