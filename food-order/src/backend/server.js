// server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Order = require('./models/Order');

const app = express();
const PORT = 5000; // You can change this if needed

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/foodAppDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// API route to place order
app.post('/api/place-order', async (req, res) => {
  try {
    const { email, items } = req.body;

    if (!email || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Invalid order data' });
    }

    const total = items.reduce((sum, item) => sum + item.price, 0);

    const newOrder = new Order({
      email,
      items,
      total
    });

    await newOrder.save();
    console.log('✅ Order saved:', newOrder);

    res.status(200).json({ message: 'Order placed successfully!' });
  } catch (error) {
    console.error('❌ Error placing order:', error);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
