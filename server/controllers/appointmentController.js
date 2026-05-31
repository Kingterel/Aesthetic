let mockAppointments = [
    { id: '1', date: new Date().toISOString(), status: 'Scheduled', client: 'Mock Client', treatment: 'Mock Treatment' }
];

exports.getAllAppointments = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json(mockAppointments);
        }
        const Appointment = require('../models/Appointment');
        const { date, status } = req.query;
        let query = {};
        if (date) {
            const startDate = new Date(date);
            const endDate = new Date(date);
            endDate.setDate(endDate.getDate() + 1);
            query.date = { $gte: startDate, $lt: endDate };
        }
        if (status) query.status = status;

        const appointments = await Appointment.find(query).populate('client').populate('treatment').populate('staff');
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getAppointmentById = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ id: req.params.id, status: 'Scheduled' });
        const Appointment = require('../models/Appointment');
        const appointment = await Appointment.findById(req.params.id).populate('client').populate('treatment').populate('staff');
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createAppointment = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            const newApt = { id: Date.now().toString(), ...req.body };
            mockAppointments.push(newApt);
            return res.status(201).json(newApt);
        }
        const Appointment = require('../models/Appointment');
        const appointment = await Appointment.create(req.body);
        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateAppointment = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ id: req.params.id, ...req.body });
        const Appointment = require('../models/Appointment');
        const appointment = await Appointment.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteAppointment = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.json({ message: 'Appointment deleted' });
        const Appointment = require('../models/Appointment');
        const appointment = await Appointment.findByIdAndDelete(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });
        res.json({ message: 'Appointment deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
