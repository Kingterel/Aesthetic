const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/dashboardController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/stats')
    .get(protect, authorize('Admin', 'Staff'), getDashboardStats);

module.exports = router;
