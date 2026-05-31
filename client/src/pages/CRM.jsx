import React, { useState } from 'react';
import { Mail, MessageCircle, Send, Users, Calendar, Filter, X, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const INITIAL_CAMPAIGNS = [
  { id: 1, name: 'Summer Glow Promo', type: 'Email', sent: 1200, openRate: '45%', status: 'Active' },
  { id: 2, name: 'Inactive Client Reactivation', type: 'WhatsApp', sent: 350, openRate: '88%', status: 'Active' },
  { id: 3, name: 'Post-Treatment Follow-ups', type: 'Automated', sent: 45, openRate: '92%', status: 'Ongoing' },
  { id: 4, name: 'Mother\'s Day Special', type: 'Email', sent: 2100, openRate: '38%', status: 'Completed' },
];

const INITIAL_WORKFLOWS = [
  { id: 1, name: 'Birthday Greetings', active: true },
  { id: 2, name: 'Appointment Reminders', active: true },
  { id: 3, name: 'Post-Treatment Care Info', active: true },
  { id: 4, name: 'Reactivate Dormant Clients', active: false },
];

const NewCampaignModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({ name: '', type: 'Email', status: 'Active' });

  const handleSave = () => {
    if (!form.name) return;
    onSave({
      id: Date.now(),
      name: form.name,
      type: form.type,
      sent: 0,
      openRate: '0%',
      status: form.status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">Create New Campaign</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Campaign Name</label>
            <input type="text" placeholder="e.g. Winter Skincare Sale" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Campaign Type</label>
            <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition">
              <option value="Email">Email</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Automated">Automated</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Initial Status</label>
            <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition">
              <option value="Active">Active</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude dark:border-white/20 text-brand-text dark:text-white/70 text-sm hover:bg-brand-beige dark:hover:bg-white/5 transition">Cancel</button>
          <button 
            onClick={handleSave} 
            disabled={!form.name}
            className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Create Campaign
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const CRM = () => {
  const [campaigns, setCampaigns] = useState(INITIAL_CAMPAIGNS);
  const [workflows, setWorkflows] = useState(INITIAL_WORKFLOWS);
  const [showModal, setShowModal] = useState(false);
  const [filterType, setFilterType] = useState('All'); // 'All' | 'Email' | 'WhatsApp' | 'Automated'

  const toggleWorkflow = (id) => {
    setWorkflows(prev => prev.map(w => w.id === id ? { ...w, active: !w.active } : w));
  };

  const handleSaveCampaign = (newCamp) => {
    setCampaigns([newCamp, ...campaigns]);
    setShowModal(false);
  };

  const filteredCampaigns = filterType === 'All' 
    ? campaigns 
    : campaigns.filter(c => c.type === filterType);

  const activeAutomations = workflows.filter(w => w.active).length;
  const totalSent = campaigns.reduce((sum, c) => sum + (typeof c.sent === 'number' ? c.sent : parseInt(c.sent || 0)), 0);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">CRM & Marketing</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-brand-dark text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm"
        >
          <Plus size={18} /> New Campaign
        </button>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-5 col-span-1 md:col-span-1 border-l-4 border-brand-blush dark:border-brand-blush/60">
          <p className="text-sm text-brand-text dark:text-white/60 mb-1">Total Contacts Reached</p>
          <h3 className="text-2xl font-semibold text-brand-dark dark:text-white">{totalSent.toLocaleString()}</h3>
        </div>
        <div className="glass-panel p-5 col-span-1 md:col-span-1 border-l-4 border-brand-gold dark:border-brand-gold/60">
          <p className="text-sm text-brand-text dark:text-white/60 mb-1">Avg Email Open Rate</p>
          <h3 className="text-2xl font-semibold text-brand-dark dark:text-white">41.5%</h3>
        </div>
        <div className="glass-panel p-5 col-span-1 md:col-span-1 border-l-4 border-[#25D366] dark:border-[#25D366]/60">
          <p className="text-sm text-brand-text dark:text-white/60 mb-1">WhatsApp Delivery</p>
          <h3 className="text-2xl font-semibold text-brand-dark dark:text-white">98%</h3>
        </div>
        <div className="glass-panel p-5 col-span-1 md:col-span-1 border-l-4 border-brand-dark dark:border-brand-dark/60">
          <p className="text-sm text-brand-text dark:text-white/60 mb-1">Active Automations</p>
          <h3 className="text-2xl font-semibold text-brand-dark dark:text-white">{activeAutomations}</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaigns List */}
        <div className="lg:col-span-2 glass-panel p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-medium text-brand-dark dark:text-white">Recent Campaigns</h3>
            <div className="flex gap-2">
              {['All', 'Email', 'WhatsApp', 'Automated'].map(type => (
                <button 
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`text-xs px-3 py-1.5 rounded-lg transition-colors ${filterType === type ? 'bg-brand-dark text-white' : 'bg-brand-beige/50 dark:bg-white/5 text-brand-text dark:text-white/60 hover:bg-brand-beige dark:hover:bg-white/10'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
          
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            <AnimatePresence>
              {filteredCampaigns.map((camp, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  key={camp.id} 
                  className="flex items-center justify-between p-4 rounded-xl border border-brand-nude/50 dark:border-white/10 bg-white/40 dark:bg-white/5 hover:bg-brand-beige/50 dark:hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${camp.type === 'Email' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-500' : camp.type === 'WhatsApp' ? 'bg-green-50 dark:bg-green-900/20 text-green-500' : 'bg-brand-nude/30 dark:bg-brand-blush/20 text-brand-dark dark:text-brand-blush'}`}>
                      {camp.type === 'Email' ? <Mail size={18} /> : camp.type === 'WhatsApp' ? <MessageCircle size={18} /> : <Calendar size={18} />}
                    </div>
                    <div>
                      <h4 className="font-medium text-brand-dark dark:text-white text-sm">{camp.name}</h4>
                      <p className="text-xs text-brand-text dark:text-white/50 mt-0.5">{camp.type} • Sent to {camp.sent}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-right flex-shrink-0">
                    <div>
                      <p className="text-[10px] text-brand-text dark:text-white/40 mb-0.5 uppercase tracking-wider">Open Rate</p>
                      <p className="text-sm font-semibold text-brand-dark dark:text-white">{camp.openRate}</p>
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${camp.status === 'Active' || camp.status === 'Ongoing' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : camp.status === 'Draft' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-white/50'}`}>
                      {camp.status}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {filteredCampaigns.length === 0 && (
              <div className="text-center py-8 text-sm text-brand-text dark:text-white/40">
                No campaigns found for this filter.
              </div>
            )}
          </div>
        </div>

        {/* Workflows */}
        <div className="space-y-6">
          <div className="glass-panel p-6">
            <h3 className="font-medium text-brand-dark dark:text-white mb-6 text-sm">Automated Workflows</h3>
            <div className="space-y-3">
              {workflows.map((flow) => (
                <div key={flow.id} className="flex justify-between items-center p-3.5 rounded-xl border border-brand-nude/50 dark:border-white/10 bg-white/30 dark:bg-white/5 hover:bg-white/50 dark:hover:bg-white/10 transition-colors">
                  <span className={`text-sm font-medium transition-colors ${flow.active ? 'text-brand-dark dark:text-white' : 'text-brand-text dark:text-white/50'}`}>{flow.name}</span>
                  <button 
                    onClick={() => toggleWorkflow(flow.id)}
                    className={`w-10 h-5 rounded-full relative transition-colors duration-300 ease-in-out focus:outline-none flex-shrink-0 ${flow.active ? 'bg-brand-blush dark:bg-brand-dark' : 'bg-gray-200 dark:bg-white/10'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 shadow-sm transition-transform duration-300 ease-in-out ${flow.active ? 'translate-x-5' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showModal && <NewCampaignModal onClose={() => setShowModal(false)} onSave={handleSaveCampaign} />}
      </AnimatePresence>
    </div>
  );
};

export default CRM;
