const express = require('express');
const router = express.Router();
const { getAllCampaigns, createCampaign, sendCampaign } = require('../controllers/campaignController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, authorize('Admin', 'Staff'), getAllCampaigns)
    .post(protect, authorize('Admin', 'Staff'), createCampaign);

router.route('/:id/send')
    .post(protect, authorize('Admin', 'Staff'), sendCampaign);

module.exports = router;
