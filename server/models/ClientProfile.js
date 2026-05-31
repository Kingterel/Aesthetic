const mongoose = require('mongoose');

const ClientProfileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    medicalHistory: {
        type: String
    },
    skinType: {
        type: String
    },
    allergies: {
        type: String
    },
    beforeAfterPhotos: [{
        url: String,
        description: String,
        date: { type: Date, default: Date.now }
    }],
    notes: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('ClientProfile', ClientProfileSchema);
