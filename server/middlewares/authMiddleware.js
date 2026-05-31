const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
            req.user = decoded;
            
            // Standardize role to Title Case to match model schema representation
            if (req.user && req.user.role) {
                req.user.role = req.user.role.charAt(0).toUpperCase() + req.user.role.slice(1).toLowerCase();
            }
            return next();
        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(401).json({ message: 'Not authorized, user role missing' });
        }
        const userRoleLower = req.user.role.toLowerCase();
        const authorizedRolesLower = roles.map(role => role.toLowerCase());
        
        if (!authorizedRolesLower.includes(userRoleLower)) {
            return res.status(403).json({ message: `User role ${req.user.role} is not authorized` });
        }
        return next();
    };
};

module.exports = { protect, authorize };
