const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// Create new order from cart
router.post('/create', async (req, res) => {
    try {
        const { userId, items, totalAmount } = req.body;
        
        console.log('Received order data:', { userId, items, totalAmount });
        
        const order = new Order({
            userId,
            items,
            totalAmount
        });

        await order.save();
        console.log('Order saved successfully:', order);
        
        res.status(201).json({ 
            success: true,
            orderId: order._id,
            orderSummary: {
                items: order.items,
                totalAmount: order.totalAmount,
                orderDate: order.orderDate
            }
        });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ 
            success: false,
            message: 'Error creating order', 
            error: error.message 
        });
    }
});

// Get order summary by ID
router.get('/summary/:orderId', async (req, res) => {
    try {
        const order = await Order.findById(req.params.orderId);
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        res.json({
            orderId: order._id,
            items: order.items,
            totalAmount: order.totalAmount,
            orderDate: order.orderDate,
            status: order.status
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order', error: error.message });
    }
});

// Get all orders for a user
router.get('/user/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId })
            .sort({ orderDate: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error: error.message });
    }
});

module.exports = router;
