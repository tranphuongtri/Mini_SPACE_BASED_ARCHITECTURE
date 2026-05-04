const express = require('express');
const router = express.Router();
const { checkout, getHistory } = require('../controllers/orderController');

// POST /order/checkout
router.post('/checkout', checkout);

// GET /order/history/:userId
router.get('/history/:userId', getHistory);

module.exports = router;