exports.getDashboardStats = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json({
                totalAppointments: 152,
                newClients: 24,
                revenue: 12500,
                pendingTasks: 5,
                recentAppointments: [
                    { id: '1', clientName: 'Jane Doe', treatment: 'Botox', date: new Date().toISOString() },
                    { id: '2', clientName: 'Alice Smith', treatment: 'Laser Hair Removal', date: new Date().toISOString() }
                ]
            });
        }
        
        // When DB is connected, we would aggregate data here.
        const Appointment = require('../models/Appointment');
        const User = require('../models/User');
        
        const totalAppointments = await Appointment.countDocuments();
        const newClients = await User.countDocuments({ role: 'Client', createdAt: { $gte: new Date(new Date().setDate(new Date().getDate()-30)) } });
        
        // Mocking revenue as we don't have a payment module yet
        const revenue = 15000;
        
        res.json({
            totalAppointments,
            newClients,
            revenue,
            pendingTasks: 0
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
