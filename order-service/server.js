require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const orderRoutes = require('./routes/orders');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shopping-cart-orders', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Routes
app.use('/api/orders', orderRoutes);

// Basic error handling
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const port = process.env.ORDER_SERVICE_PORT || 3003;
app.listen(port, () => {
    console.log(`Order service running on port ${port}`);
});
