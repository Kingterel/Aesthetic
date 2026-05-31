import React, { useState, useEffect } from 'react';
import { Search, Filter, Plus, Phone, Mail, MoreVertical, X, Trash2, Edit3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const MOCK_CLIENTS = [
  { id: '1', name: 'Esther Ogwu', email: 'esther.o@example.com', phone: '+234 801 234 5678', lastVisit: '12 May 2026', totalSpent: '₦450,000', visits: 12 },
  { id: '2', name: 'Joyce Adeniyi', email: 'joyce.a@example.com', phone: '+234 802 345 6789', lastVisit: '05 May 2026', totalSpent: '₦120,000', visits: 4 },
  { id: '3', name: 'Aisha Bello', email: 'aisha.b@example.com', phone: '+234 803 456 7890', lastVisit: '28 Apr 2026', totalSpent: '₦850,000', visits: 26 },
  { id: '4', name: 'Chinwe Okafor', email: 'chinwe.o@example.com', phone: '+234 804 567 8901', lastVisit: '15 Apr 2026', totalSpent: '₦320,000', visits: 9 },
  { id: '5', name: 'Sarah Alade', email: 'sarah.a@example.com', phone: '+234 805 678 9012', lastVisit: '02 Apr 2026', totalSpent: '₦55,000', visits: 2 },
  { id: '6', name: 'Ngozi Emeka', email: 'ngozi.e@example.com', phone: '+234 806 789 0123', lastVisit: '22 Mar 2026', totalSpent: '₦680,000', visits: 18 },
];

const ClientModal = ({ client, onClose, onSave }) => {
  const [form, setForm] = useState(client || { name: '', email: '', phone: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const isEdit = !!client?.id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">{isEdit ? 'Edit Client' : 'Add Client'}</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Full Name', key: 'name', type: 'text', placeholder: 'e.g. Esther Ogwu' },
            { label: 'Email Address', key: 'email', type: 'email', placeholder: 'client@email.com' },
            { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: '+234 xxx xxx xxxx' },
          ].map(f => (
            <div key={f.key}>
              <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} value={form[f.key] || ''}
                onChange={e => set(f.key, e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude text-brand-text text-sm hover:bg-brand-beige transition">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">
            {isEdit ? 'Save Changes' : 'Add Client'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Clients = () => {
  const toast = useToast();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null); // null | 'add' | client object

  useEffect(() => {
    const fetchClients = async () => {
      try {
        await api.get('/client-profiles');
        setClients(MOCK_CLIENTS);
      } catch {
        setClients(MOCK_CLIENTS);
      } finally {
        setLoading(false);
      }
    };
    fetchClients();
  }, []);

  const handleSave = async (form) => {
    try {
      if (form.id) {
        setClients(prev => prev.map(c => c.id === form.id ? { ...c, ...form } : c));
        toast({ type: 'success', message: 'Client updated successfully!' });
      } else {
        const newClient = { ...form, id: Date.now().toString(), lastVisit: 'Never', totalSpent: '₦0', visits: 0 };
        setClients(prev => [newClient, ...prev]);
        toast({ type: 'success', message: 'Client added successfully!' });
      }
      setModal(null);
    } catch {
      toast({ type: 'error', message: 'Failed to save client.' });
    }
  };

  const handleDelete = (id) => {
    setClients(prev => prev.filter(c => c.id !== id));
    toast({ type: 'success', message: 'Client removed.' });
  };

  const filtered = clients.filter(c =>
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.phone?.includes(search)
  );

  const tierColor = (visits) => {
    if (visits >= 20) return 'bg-brand-gold/10 text-brand-gold border border-brand-gold/20';
    if (visits >= 8) return 'bg-brand-blush/10 text-brand-dark border border-brand-blush/30';
    return 'bg-brand-beige text-brand-text border border-brand-nude/50';
  };
  const tierLabel = (visits) => visits >= 20 ? '★ VIP' : visits >= 8 ? 'Regular' : 'New';

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Clients Directory</h2>
          <p className="text-sm text-brand-text dark:text-white/40 mt-0.5">{clients.length} total clients</p>
        </div>
        <button onClick={() => setModal('add')} className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
          <Plus size={18} /> Add Client
        </button>
      </div>

      <div className="glass-panel p-6">
        <div className="flex gap-3 mb-6 max-w-md">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" size={16} />
            <input type="text" placeholder="Search by name, email or phone..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 focus:outline-none focus:border-brand-blush text-sm dark:text-white" />
          </div>
          <button className="p-2 border border-brand-nude dark:border-white/10 rounded-xl text-brand-text dark:text-white/50 hover:bg-brand-beige/50 dark:hover:bg-white/5 transition">
            <Filter size={18} />
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-8 h-8 border-4 border-brand-blush border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((client, i) => (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.05 }} key={client.id}
                  className="bg-white/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 rounded-2xl p-5 hover:shadow-soft transition-all group">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        {client.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-medium text-brand-dark dark:text-white">{client.name}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${tierColor(client.visits)}`}>{tierLabel(client.visits)}</span>
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                      <button onClick={() => setModal(client)} className="p-1.5 rounded-lg hover:bg-brand-beige dark:hover:bg-white/10 text-brand-text dark:text-white/50 transition"><Edit3 size={14} /></button>
                      <button onClick={() => handleDelete(client.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-brand-text hover:text-red-500 transition"><Trash2 size={14} /></button>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-xs text-brand-text dark:text-white/50">
                      <Mail size={13} className="text-brand-blush" />{client.email}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-brand-text dark:text-white/50">
                      <Phone size={13} className="text-brand-blush" />{client.phone}
                    </div>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-brand-nude/30 dark:border-white/5 text-xs">
                    <div>
                      <span className="text-brand-text/70 dark:text-white/30 block mb-0.5">Last Visit</span>
                      <span className="font-medium text-brand-dark dark:text-white">{client.lastVisit}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-brand-text/70 dark:text-white/30 block mb-0.5">Total Spent</span>
                      <span className="font-semibold text-brand-gold">{client.totalSpent}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && <ClientModal client={modal === 'add' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
      </AnimatePresence>
    </div>
  );
};

export default Clients;
