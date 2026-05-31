import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Plus, Search, Filter, MoreHorizontal, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const MOCK_APPOINTMENTS = [
  { id: '1', client: 'Esther Ogwu', service: 'Acne Treatment', time: '09:00 AM', date: 'Today', status: 'Confirmed', staff: 'Dr. Sarah' },
  { id: '2', client: 'Joyce Adeniyi', service: 'Chemical Peel', time: '11:00 AM', date: 'Today', status: 'In Progress', staff: 'Nurse Emma' },
  { id: '3', client: 'Aisha Bello', service: 'Microneedling', time: '01:30 PM', date: 'Today', status: 'Pending', staff: 'Dr. Sarah' },
  { id: '4', client: 'Chinwe Okafor', service: 'HydraFacial', time: '03:00 PM', date: 'Today', status: 'Confirmed', staff: 'Nurse Emma' },
  { id: '5', client: 'Adaeze Eze', service: 'Botox', time: '04:30 PM', date: 'Today', status: 'Pending', staff: 'Dr. Tunde' },
];

const STATUS_COLORS = {
  'Confirmed': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  'In Progress': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  'Pending': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  'Cancelled': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  'Completed': 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
};

const NewAppointmentModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({ client: '', service: '', time: '', date: '', staff: '', status: 'Pending' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">New Appointment</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Client Name', key: 'client', type: 'text', placeholder: 'e.g. Esther Ogwu' },
            { label: 'Service', key: 'service', type: 'text', placeholder: 'e.g. HydraFacial' },
            { label: 'Date', key: 'date', type: 'date', placeholder: '' },
            { label: 'Time', key: 'time', type: 'time', placeholder: '' },
            { label: 'Staff', key: 'staff', type: 'text', placeholder: 'e.g. Dr. Sarah' },
          ].map(f => (
            <div key={f.key} className={f.key === 'client' || f.key === 'service' ? 'col-span-2' : ''}>
              <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} value={form[f.key]}
                onChange={e => set(f.key, e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude text-brand-text text-sm hover:bg-brand-beige transition">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">Save Appointment</button>
        </div>
      </motion.div>
    </div>
  );
};

const Appointments = () => {
  const toast = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await api.get('/appointments');
        // Merge API data with rich mock display data
        if (Array.isArray(res.data) && res.data.length > 0) {
            // Check if mock id is there to avoid double rendering MOCK if backend returns it
            const backendApts = res.data.filter(a => a.client !== 'Mock Client');
            setAppointments([...backendApts, ...MOCK_APPOINTMENTS]);
        } else {
            setAppointments(MOCK_APPOINTMENTS);
        }
      } catch {
        setAppointments(MOCK_APPOINTMENTS);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const handleSave = async (form) => {
    try {
      await api.post('/appointments', form);
      const newApt = { ...form, id: Date.now().toString() };
      setAppointments(prev => [newApt, ...prev]);
      toast({ type: 'success', message: 'Appointment booked successfully!' });
      setShowModal(false);
    } catch {
      toast({ type: 'error', message: 'Failed to save appointment.' });
    }
  };

  const handleStatusChange = (id, status) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    toast({ type: 'success', message: `Appointment marked as ${status}` });
  };

  const filtered = appointments.filter(a =>
    a.client?.toLowerCase().includes(search.toLowerCase()) ||
    a.service?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Appointments</h2>
          <p className="text-sm text-brand-text dark:text-white/40 mt-0.5">{appointments.length} scheduled today</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
          <Plus size={18} /> New Appointment
        </button>
      </div>

      <div className="glass-panel p-6">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
          <div className="flex gap-3 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" size={16} />
              <input type="text" placeholder="Search by client or service..." value={search} onChange={e => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 focus:outline-none focus:border-brand-blush text-sm dark:text-white" />
            </div>
            <button className="p-2 border border-brand-nude dark:border-white/10 rounded-xl text-brand-text dark:text-white/50 hover:bg-brand-beige/50 dark:hover:bg-white/5 transition">
              <Filter size={18} />
            </button>
          </div>
          <div className="flex gap-1 bg-brand-beige/50 dark:bg-white/5 p-1 rounded-xl">
            {['All', 'Confirmed', 'Pending', 'Completed'].map((s, i) => (
              <button key={s} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${i === 0 ? 'bg-white dark:bg-white/10 shadow-sm text-brand-dark dark:text-white' : 'text-brand-text dark:text-white/50 hover:text-brand-dark dark:hover:text-white'}`}>{s}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-brand-blush border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-brand-nude/50 dark:border-white/10 text-xs text-brand-text dark:text-white/40 uppercase tracking-wide">
                  <th className="pb-3 font-medium">Client</th>
                  <th className="pb-3 font-medium">Service</th>
                  <th className="pb-3 font-medium">Date & Time</th>
                  <th className="pb-3 font-medium">Staff</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filtered.map((apt, i) => (
                    <motion.tr initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      key={apt.id} className="border-b border-brand-nude/30 dark:border-white/5 hover:bg-brand-beige/30 dark:hover:bg-white/5 transition-colors group">
                      <td className="py-4 text-sm font-medium text-brand-dark dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white text-xs font-bold">
                            {apt.client?.split(' ').map(n => n[0]).join('')}
                          </div>
                          {apt.client}
                        </div>
                      </td>
                      <td className="py-4 text-sm text-brand-text dark:text-white/60">{apt.service}</td>
                      <td className="py-4 text-sm text-brand-text dark:text-white/60">
                        <div className="flex flex-col gap-0.5">
                          <span className="flex items-center gap-1"><CalendarIcon size={12} /> {apt.date}</span>
                          <span className="flex items-center gap-1 text-xs"><Clock size={11} /> {apt.time}</span>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-brand-text dark:text-white/60">{apt.staff}</td>
                      <td className="py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${STATUS_COLORS[apt.status] || STATUS_COLORS['Pending']}`}>
                          {apt.status}
                        </span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                          <button onClick={() => handleStatusChange(apt.id, 'Confirmed')} title="Confirm"
                            className="w-7 h-7 rounded-full bg-green-100 text-green-600 flex items-center justify-center hover:bg-green-200 transition"><Check size={14} /></button>
                          <button onClick={() => handleStatusChange(apt.id, 'Cancelled')} title="Cancel"
                            className="w-7 h-7 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200 transition"><X size={14} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-brand-text dark:text-white/30 text-sm">No appointments found</div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && <NewAppointmentModal onClose={() => setShowModal(false)} onSave={handleSave} />}
      </AnimatePresence>
    </div>
  );
};

export default Appointments;
