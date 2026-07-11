const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { v4: uuidv4 } = require('uuid');

router.get('/', async (req, res) => {
  try {
    const userId = req.headers['x-user-id'];
    const orders = await Order.find({ buyer: userId }).populate('products.product');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { products, totalAmount } = req.body;
    const buyerId = req.headers['x-user-id'];

    if (!buyerId) return res.status(401).json({ message: 'Please login' });

    const order = await Order.create({
      orderNumber: `ORD-${Date.now()}`,
      buyer: buyerId,
      products,
      totalAmount,
    });

    res.status(201).json({ message: 'Order created', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
