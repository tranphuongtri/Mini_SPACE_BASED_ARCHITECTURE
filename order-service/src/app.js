const express = require('express');
const cors = require('cors');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'PU3 Order Service is running 🚀' });
});

// Routes
app.use('/order', orderRoutes);

module.exports = app;