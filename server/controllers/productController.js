exports.getAllProducts = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json([
                { id: '1', name: 'Botox Vial', stock: 50, price: 300 },
                { id: '2', name: 'Dermal Filler', stock: 4, price: 200 } // Low stock example
            ]);
        }
        const Product = require('../models/Product');
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ id: req.params.id, name: 'Mock Product', stock: 10, price: 100 });
        const Product = require('../models/Product');
        const product = await Product.findById(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.status(201).json({ id: 'mock_id', ...req.body });
        const Product = require('../models/Product');
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ id: req.params.id, ...req.body });
        const Product = require('../models/Product');
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ message: 'Product deleted' });
        const Product = require('../models/Product');
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ message: 'Product not found' });
        res.json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getLowStockProducts = async (req, res) => {
    try {
        const threshold = parseInt(req.query.threshold) || 10;
        if (process.env.NODE_ENV === 'mock') {
            return res.json([
                { id: '2', name: 'Dermal Filler', stock: 4, price: 200 }
            ]);
        }
        const Product = require('../models/Product');
        const products = await Product.find({ stock: { $lte: threshold } });
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
