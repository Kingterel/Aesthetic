const express = require('express');
const router = express.Router();
const { getAllTreatments, createTreatment } = require('../controllers/treatmentController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
    .get(getAllTreatments)
    .post(protect, authorize('Admin'), createTreatment);

module.exports = router;
