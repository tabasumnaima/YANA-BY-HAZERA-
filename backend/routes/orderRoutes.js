const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');

// @route   POST /api/orders
// @desc    Create new order (Buy Now)
router.post('/', async (req, res) => {
    const { userId, items, totalAmount } = req.body;

    try {
        const order = new Order({
            userId,
            items,
            totalAmount,
            orderStatus: 'Confirmed'
        });

        const createdOrder = await order.save();

        // Clear cart after successful order
        await Cart.findOneAndDelete({ userId });

        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/orders/:userId
// @desc    Get user orders
router.get('/:userId', async (req, res) => {
    try {
        const orders = await Order.find({ userId: req.params.userId });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
