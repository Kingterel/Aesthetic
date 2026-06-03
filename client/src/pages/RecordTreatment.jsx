import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Check, X } from 'lucide-react';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const RecordTreatment = () => {
  const navigate = useNavigate();
  const toast = useToast();
  console.log('RecordTreatment component rendered');
  const [form, setForm] = useState({
    client: '',
    treatment: '',
    date: '',
    notes: '',
    duration: '', // minutes
    price: '',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      // Map form fields to Treatment schema
      const payload = {
        name: form.treatment,
        description: form.notes,
        durationMinutes: Number(form.duration),
        price: Number(form.price),
        // You could optionally store client info elsewhere
      };
      // Log payload for debugging
      console.log('Submitting treatment payload:', payload);
      await api.post('/treatments', payload);
      toast({ type: 'success', message: 'Treatment recorded successfully!' });
      navigate('/dashboard');
    } catch (err) {
      console.error('Error saving treatment:', err);
      if (err.response && err.response.status === 401) {
        toast({ type: 'error', message: 'Session expired. Please log in again.' });
        navigate('/login');
        return;
      }
      toast({ type: 'error', message: err.response?.data?.message || 'Failed to record treatment.' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F2] dark:bg-[#120d10] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8"
      >
        <h1 className="text-2xl font-bold text-center text-brand-dark dark:text-white mb-4">Record Treatment Form</h1>
        <div className="flex justify-between items-center mb-6">
          <p className="text-center text-brand-dark dark:text-white mb-4">Record Treatment Form</p>
          <button onClick={() => navigate('/dashboard')} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-brand-dark dark:text-white/80 mb-2">Client Name</label>
            <input
              type="text"
              placeholder="e.g. John Doe"
              value={form.client}
              onChange={e => set('client', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark dark:text-white/80 mb-2">Treatment</label>
            <input
              type="text"
              placeholder="e.g. Microneedling"
              value={form.treatment}
              onChange={e => set('treatment', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition"
              required
            />
          </div>
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" />
              <input
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark dark:text-white/80 mb-2">Duration (minutes)</label>
            <input
              type="number"
              placeholder="e.g. 60"
              value={form.duration}
              onChange={e => set('duration', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-brand-dark dark:text-white/80 mb-2">Price</label>
            <input
              type="number"
              placeholder="e.g. 100"
              value={form.price}
              onChange={e => set('price', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 rounded-xl bg-brand-dark text-white font-medium hover:bg-brand-dark/90 transition-shadow shadow-sm">
            <Check className="inline mr-2" size={16} /> Save Treatment
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default RecordTreatment;
