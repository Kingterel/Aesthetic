exports.createOrder = async (req, res) => {
    try {
        const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

        if (orderItems && orderItems.length === 0) {
            return res.status(400).json({ message: 'No order items' });
        }

        if (process.env.NODE_ENV === 'mock') {
            return res.status(201).json({ 
                id: 'mock_order_id', 
                user: req.user ? req.user.id : 'mock_user',
                orderItems, 
                shippingAddress, 
                paymentMethod, 
                totalPrice,
                isPaid: false,
                isDelivered: false
            });
        }

        const Order = require('../models/Order');
        const order = new Order({
            user: req.user.id,
            orderItems,
            shippingAddress,
            paymentMethod,
            totalPrice
        });

        const createdOrder = await order.save();
        res.status(201).json(createdOrder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json({ id: req.params.id, status: 'Pending', totalPrice: 150 });
        }
        
        const Order = require('../models/Order');
        const order = await Order.findById(req.params.id).populate('user', 'firstName lastName email');
        
        if (!order) return res.status(404).json({ message: 'Order not found' });
        
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMyOrders = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json([
                { id: '1', totalPrice: 150, isPaid: true, createdAt: new Date() }
            ]);
        }
        
        const Order = require('../models/Order');
        const orders = await Order.find({ user: req.user.id });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
