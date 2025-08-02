const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

router.post('/place-order', async (req, res) => {
  try {
    const { email, items } = req.body;
    const total = items.reduce((acc, item) => acc + item.price, 0);

    const newOrder = new Order({ email, items, total });
    await newOrder.save();

    res.status(201).json({ message: 'Order placed successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to place order' });
  }
});

module.exports = router;
