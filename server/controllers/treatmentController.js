exports.getAllTreatments = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json([]);
        const Treatment = require('../models/Treatment');
        const treatments = await Treatment.find();
        res.json(treatments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createTreatment = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.status(201).json(req.body);
        const Treatment = require('../models/Treatment');
        const treatment = await Treatment.create(req.body);
        res.status(201).json(treatment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
