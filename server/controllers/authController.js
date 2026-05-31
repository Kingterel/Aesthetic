const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const generateToken = (id, role) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'fallback_secret', {
        expiresIn: '30d',
    });
};

exports.register = async (req, res) => {
    try {
        // Mocked response for development if DB fails
        if (process.env.NODE_ENV === 'mock') {
            const bodyRole = req.body.role || 'Admin';
            const normalizedRole = bodyRole.charAt(0).toUpperCase() + bodyRole.slice(1).toLowerCase();
            return res.status(201).json({ token: 'mocked_token', user: { id: 'mocked_id', ...req.body, role: normalizedRole } });
        }

        const { firstName, lastName, email, password, role } = req.body;
        
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'User already exists' });

        user = await User.create({ firstName, lastName, email, password, role });

        res.status(201).json({
            _id: user._id,
            firstName: user.firstName,
            email: user.email,
            role: user.role,
            token: generateToken(user._id, user.role),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            const bodyRole = req.body.role || 'Admin';
            const normalizedRole = bodyRole.charAt(0).toUpperCase() + bodyRole.slice(1).toLowerCase();
            return res.status(200).json({ token: 'mocked_token', user: { email: req.body.email, role: normalizedRole, firstName: 'Admin', lastName: 'User' } });
        }

        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user._id,
                firstName: user.firstName,
                email: user.email,
                role: user.role,
                token: generateToken(user._id, user.role),
            });
        } else {
            res.status(401).json({ message: 'Invalid credentials' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMe = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            const role = req.user?.role || 'Admin';
            return res.status(200).json({ 
                _id: 'mocked_id',
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@bareskin.com', 
                role: role
            });
        }

        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
