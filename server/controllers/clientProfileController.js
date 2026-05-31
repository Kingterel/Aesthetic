exports.getAllProfiles = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json([
                { user: 'mock_user_1', notes: 'Client 1 profile' },
                { user: 'mock_user_2', notes: 'Client 2 profile' }
            ]);
        }
        const ClientProfile = require('../models/ClientProfile');
        const profiles = await ClientProfile.find().populate('user', 'firstName lastName email');
        res.json(profiles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProfile = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ message: 'Mock Profile', beforeAfterPhotos: [] });
        const ClientProfile = require('../models/ClientProfile');
        const profile = await ClientProfile.findOne({ user: req.params.userId }).populate('user', 'firstName lastName email');
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ user: req.params.userId, ...req.body });
        const ClientProfile = require('../models/ClientProfile');
        const profile = await ClientProfile.findOneAndUpdate({ user: req.params.userId }, req.body, { new: true, upsert: true });
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addBeforeAfterPhoto = async (req, res) => {
    try {
        const { url, description } = req.body;
        if (process.env.NODE_ENV === 'mock') {
            return res.json({ message: 'Photo added to mock profile', photo: { url, description, date: new Date() } });
        }
        const ClientProfile = require('../models/ClientProfile');
        const profile = await ClientProfile.findOne({ user: req.params.userId });
        if (!profile) return res.status(404).json({ message: 'Profile not found' });
        
        profile.beforeAfterPhotos.push({ url, description });
        await profile.save();
        
        res.json(profile);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
