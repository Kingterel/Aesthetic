const express = require('express');
const router = express.Router();
const { getAllProfiles, getProfile, updateProfile, addBeforeAfterPhoto } = require('../controllers/clientProfileController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, authorize('Admin', 'Staff'), getAllProfiles);

router.route('/:userId')
    .get(protect, getProfile)
    .put(protect, updateProfile);

router.route('/:userId/photos')
    .post(protect, authorize('Admin', 'Staff'), addBeforeAfterPhoto);

module.exports = router;
