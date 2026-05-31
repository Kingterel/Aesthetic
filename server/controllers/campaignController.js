// Mocking nodemailer
const mockSendEmail = (to, subject, content) => {
    console.log(`[MOCK EMAIL] Sending to: ${to}`);
    console.log(`[MOCK EMAIL] Subject: ${subject}`);
    console.log(`[MOCK EMAIL] Content:\n${content}`);
};

exports.getAllCampaigns = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') {
            return res.json([
                { id: '1', name: 'Summer Special', status: 'Draft', targetAudience: 'All' },
                { id: '2', name: 'Welcome Back', status: 'Sent', targetAudience: 'Inactive Clients' }
            ]);
        }
        const Campaign = require('../models/Campaign');
        const campaigns = await Campaign.find();
        res.json(campaigns);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createCampaign = async (req, res) => {
    try {
        if (process.env.NODE_ENV === 'mock') return res.status(201).json({ id: 'mock_campaign_id', ...req.body });
        const Campaign = require('../models/Campaign');
        const campaign = await Campaign.create(req.body);
        res.status(201).json(campaign);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.sendCampaign = async (req, res) => {
    try {
        const { id } = req.params;
        let campaign;
        
        if (process.env.NODE_ENV === 'mock') {
            campaign = { id, name: 'Mock Campaign', subject: 'Mock Subject', content: 'Mock Content', status: 'Sent' };
            mockSendEmail('all_clients@example.com', campaign.subject, campaign.content);
            return res.json({ message: 'Campaign sent (mocked)', campaign });
        }

        const Campaign = require('../models/Campaign');
        campaign = await Campaign.findById(id);
        
        if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
        
        // Mocking the actual sending process
        mockSendEmail('target_audience@example.com', campaign.subject, campaign.content);
        
        campaign.status = 'Sent';
        await campaign.save();

        res.json({ message: 'Campaign sent successfully', campaign });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
