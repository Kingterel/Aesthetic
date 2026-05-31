const express = require('express');
const router = express.Router();
const { getAllAppointments, getAppointmentById, createAppointment, updateAppointment, deleteAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middlewares/authMiddleware');

router.route('/')
    .get(protect, getAllAppointments)
    .post(protect, createAppointment);

router.route('/:id')
    .get(protect, getAppointmentById)
    .put(protect, updateAppointment)
    .delete(protect, deleteAppointment);

module.exports = router;
