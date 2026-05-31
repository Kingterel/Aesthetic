const mongoose = require('mongoose');

const CampaignSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['Draft', 'Scheduled', 'Sent'],
        default: 'Draft'
    },
    targetAudience: {
        type: String,
        enum: ['All', 'Active Clients', 'Inactive Clients'],
        default: 'All'
    },
    scheduledDate: {
        type: Date
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Campaign', CampaignSchema);
