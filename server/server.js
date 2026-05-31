const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mocked DB Connection
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/bareskin';
        // Only attempt connection if we are not in a 'mock' environment
        if (process.env.NODE_ENV !== 'mock') {
            await mongoose.connect(mongoURI);
            console.log('MongoDB Connected...');
        } else {
            console.log('Running with Mocked MongoDB...');
        }
    } catch (err) {
        console.error('MongoDB connection error. Running without DB temporarily:', err.message);
        // Continue running without crashing
    }
};

connectDB();

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/treatments', require('./routes/treatmentRoutes'));
app.use('/api/client-profiles', require('./routes/clientProfileRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/campaigns', require('./routes/campaignRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));

app.get('/', (req, res) => res.send('BareSkin API Running'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
