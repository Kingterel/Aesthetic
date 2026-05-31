import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Heart, ShoppingBag, MessageCircle, ArrowRight, Star, Clock, X, Plus } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

const tabs = ['Overview', 'Appointments', 'Skin Progress', 'Routine', 'Shop'];

const INITIAL_APPOINTMENTS = [
  { id: 1, service: 'HydraFacial Deep Cleanse', staff: 'Dr. Sarah Alade', date: 'Wed, 4 June 2026', time: '10:00 AM', status: 'Confirmed' },
  { id: 2, service: 'LED Light Therapy', staff: 'Nurse Emma Okafor', date: 'Mon, 16 June 2026', time: '02:30 PM', status: 'Pending' },
];

const PAST_APPOINTMENTS = [
  { id: 3, service: 'Chemical Peel', staff: 'Dr. Sarah Alade', date: 'Sat, 10 May 2026', time: '11:00 AM', status: 'Completed' }
];

const routine = [
  { step: 'AM', items: ['Gentle Foaming Cleanser', 'Niacinamide 10% Serum', 'SPF 50+ Invisible Shield'] },
  { step: 'PM', items: ['Micellar Cleansing Water', 'Vitamin C Elixir', 'Overnight Retinol Oil', 'Peptide Moisturizer'] },
];

const PROGRESS_RECORDS = [
  {
    id: 1,
    treatment: 'Acne Clearing Protocol',
    duration: 'Week 8',
    before: 'https://images.unsplash.com/photo-1512496015851-a1fbcf69b0fa?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1542038383-7c8702b8dce4?w=400&q=80',
    notes: 'Fantastic improvement! Your acne score has reduced by 68% in just 8 weeks. – Dr. Sarah'
  }
];

const SHOP_ITEMS = [
  { id: 1, name: 'Vitamin C Elixir', price: '₦25,000', category: 'Serum', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&q=80' },
  { id: 2, name: 'SPF 50+ Invisible Shield', price: '₦18,500', category: 'Sunscreen', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=300&q=80' },
  { id: 3, name: 'Overnight Retinol Oil', price: '₦32,000', category: 'Treatment', img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=300&q=80' },
];

const BookingModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({ service: '', date: '', time: '' });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">Request Appointment</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Service</label>
            <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition">
              <option value="">Select a service...</option>
              <option value="HydraFacial Deep Cleanse">HydraFacial Deep Cleanse</option>
              <option value="Chemical Peel">Chemical Peel</option>
              <option value="Microneedling">Microneedling</option>
              <option value="Botox Consultation">Botox Consultation</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Preferred Date</label>
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Preferred Time</label>
            <input type="time" value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude dark:border-white/20 text-brand-text dark:text-white/70 text-sm hover:bg-brand-beige dark:hover:bg-white/5 transition">Cancel</button>
          <button 
            onClick={() => onSave({ ...form, id: Date.now(), status: 'Pending', staff: 'Assigned Later' })} 
            disabled={!form.service || !form.date || !form.time}
            className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Request
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const ClientPortal = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [upcoming, setUpcoming] = useState(INITIAL_APPOINTMENTS);
  const [showModal, setShowModal] = useState(false);
  const { user } = useContext(AuthContext);
  const toast = useToast();
  const navigate = useNavigate();

  const fullName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Esther Ogwu' : 'Esther Ogwu';

  const handleBook = (apt) => {
    // Reformat date strings for display if needed
    const displayDate = new Date(apt.date).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    setUpcoming(prev => [{ ...apt, date: displayDate }, ...prev]);
    setShowModal(false);
    toast({ type: 'success', message: 'Appointment request sent successfully! We will confirm shortly.' });
  };

  const handleAddToCart = (item) => {
    toast({ type: 'success', message: `${item.name} added to cart!` });
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Welcome Banner */}
      <div className="glass-panel p-8 bg-gradient-to-r from-brand-blush/40 dark:from-brand-blush/10 to-brand-nude/30 dark:to-brand-nude/5 relative overflow-hidden border-brand-blush/20 dark:border-white/5">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-brand-nude/30 dark:from-white/5 to-transparent" />
        <div className="relative z-10">
          <p className="text-brand-text dark:text-white/60 text-sm mb-1">Welcome back 👋</p>
          <h2 className="text-3xl font-semibold text-brand-dark dark:text-white mb-2">{fullName}</h2>
          <p className="text-brand-text dark:text-white/60 text-sm">Member since Jan 2025 · <span className="text-brand-gold font-medium">Gold Client</span></p>
          <div className="flex gap-3 mt-5">
            <button 
              onClick={() => setShowModal(true)}
              className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm"
            >
              <Calendar size={16} /> Book Appointment
            </button>
            <button 
              onClick={() => navigate('/messages')}
              className="bg-white/60 dark:bg-white/5 border border-white dark:border-white/10 text-brand-dark dark:text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-white dark:hover:bg-white/10 transition shadow-sm"
            >
              <MessageCircle size={16} /> Chat with Clinic
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Visits', value: '14', icon: Heart, color: 'text-brand-blush' },
          { label: 'Next Appointment', value: upcoming.length > 0 ? upcoming[0].date.split(',')[1].trim().substring(0, 6) : 'None', icon: Calendar, color: 'text-brand-gold' },
          { label: 'Active Routine', value: '7 Steps', icon: Star, color: 'text-purple-400' },
          { label: 'Points Earned', value: '1,250', icon: ShoppingBag, color: 'text-green-400' },
        ].map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-5 flex items-center gap-4 border border-brand-nude/30 dark:border-white/5"
          >
            <div className="w-10 h-10 rounded-full bg-brand-beige dark:bg-white/5 flex items-center justify-center flex-shrink-0">
              <stat.icon size={20} className={stat.color} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] text-brand-text dark:text-white/50 mb-0.5 truncate uppercase tracking-wide">{stat.label}</p>
              <p className="text-lg font-semibold text-brand-dark dark:text-white truncate">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-white/50 dark:bg-[#1a1015]/50 p-1 rounded-xl w-full max-w-full overflow-x-auto border border-brand-nude/50 dark:border-white/5 scrollbar-hide">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === tab ? 'bg-brand-dark text-white shadow-sm' : 'text-brand-text dark:text-white/60 hover:text-brand-dark dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/5'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {activeTab === 'Overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="glass-panel p-6 border border-brand-nude/30 dark:border-white/5">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-medium text-brand-dark dark:text-white">Upcoming Appointments</h3>
                  <button onClick={() => setActiveTab('Appointments')} className="text-xs text-brand-gold hover:text-brand-dark dark:hover:text-white transition">View All</button>
                </div>
                <div className="space-y-4 max-h-72 overflow-y-auto pr-2">
                  {upcoming.map((apt) => (
                    <div key={apt.id} className="flex items-start gap-4 p-4 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/30 dark:border-white/5 hover:bg-brand-beige dark:hover:bg-white/10 transition">
                      <div className="w-10 h-10 rounded-full bg-brand-blush/20 dark:bg-brand-blush/10 flex items-center justify-center text-brand-dark dark:text-brand-blush flex-shrink-0">
                        <Clock size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-brand-dark dark:text-white text-sm truncate">{apt.service}</h4>
                        <p className="text-xs text-brand-text dark:text-white/50 mt-0.5 truncate">{apt.staff}</p>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <span className="text-xs text-brand-text dark:text-white/60 font-medium">{apt.date} · {apt.time}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${apt.status === 'Confirmed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400'}`}>
                            {apt.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {upcoming.length === 0 && (
                    <div className="text-center py-8 text-sm text-brand-text dark:text-white/40">No upcoming appointments.</div>
                  )}
                </div>
              </div>

              <div className="glass-panel p-6 border border-brand-nude/30 dark:border-white/5 cursor-pointer hover:border-brand-blush/50 transition" onClick={() => setActiveTab('Skin Progress')}>
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-medium text-brand-dark dark:text-white">Recent Progress</h3>
                  <button className="text-xs text-brand-gold hover:text-brand-dark dark:hover:text-white transition">View Gallery</button>
                </div>
                {PROGRESS_RECORDS.slice(0, 1).map(record => (
                  <div key={record.id}>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm aspect-video bg-brand-beige/20 dark:bg-black/20">
                        <img src={record.before} className="w-full h-full object-cover" alt="Before" />
                        <div className="absolute bottom-2 left-2 bg-white/90 dark:bg-[#1a1015]/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-semibold text-brand-dark dark:text-white">Week 1</div>
                      </div>
                      <ArrowRight size={20} className="text-brand-gold flex-shrink-0" />
                      <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm aspect-video bg-brand-beige/20 dark:bg-black/20">
                        <img src={record.after} className="w-full h-full object-cover" alt="After" />
                        <div className="absolute bottom-2 right-2 bg-brand-nude/90 dark:bg-brand-dark/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-semibold text-brand-dark dark:text-white">Week 8</div>
                      </div>
                    </div>
                    <p className="text-sm text-brand-text/80 dark:text-white/70 italic bg-brand-beige/50 dark:bg-white/5 p-3 rounded-xl border border-brand-nude/30 dark:border-white/5">
                      "{record.notes}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Appointments' && (
            <div className="glass-panel p-6 border border-brand-nude/30 dark:border-white/5">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-medium text-brand-dark dark:text-white">Your Appointment History</h3>
                <button onClick={() => setShowModal(true)} className="text-xs bg-brand-dark text-white px-3 py-1.5 rounded-lg hover:bg-brand-dark/90 transition shadow-sm font-medium">Request New</button>
              </div>
              <div className="space-y-4">
                {[...upcoming, ...PAST_APPOINTMENTS].map((apt, i) => (
                  <motion.div
                    key={apt.id || i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-xl border border-brand-nude/50 dark:border-white/10 hover:bg-brand-beige/50 dark:hover:bg-white/5 transition bg-white/40 dark:bg-transparent"
                  >
                    <div>
                      <h4 className="font-medium text-brand-dark dark:text-white text-sm">{apt.service}</h4>
                      <p className="text-xs text-brand-text dark:text-white/60 mt-1">{apt.date} · {apt.time} · {apt.staff}</p>
                    </div>
                    <span className={`text-[10px] px-2.5 py-1.5 rounded-full font-bold uppercase tracking-wider ${apt.status === 'Confirmed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : apt.status === 'Pending' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-brand-nude/50 text-brand-dark dark:bg-white/10 dark:text-white/60'}`}>
                      {apt.status}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Skin Progress' && (
            <div className="grid grid-cols-1 gap-8">
              {PROGRESS_RECORDS.map(record => (
                <div key={record.id} className="glass-panel p-6 border border-brand-nude/30 dark:border-white/5">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="font-medium text-brand-dark dark:text-white">{record.treatment}</h3>
                      <p className="text-xs text-brand-text dark:text-white/60">{record.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm group bg-brand-beige/20 dark:bg-black/20">
                      <img src={record.before} alt="Before" className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#1a1015]/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-brand-dark dark:text-white shadow-sm">Before</div>
                    </div>
                    <div className="w-10 flex flex-col items-center justify-center text-brand-gold flex-shrink-0">
                      <ArrowRight size={28} />
                    </div>
                    <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm group bg-brand-beige/20 dark:bg-black/20">
                      <img src={record.after} alt="After" className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute top-4 right-4 bg-brand-nude/90 dark:bg-brand-dark/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-brand-dark dark:text-white shadow-sm">After</div>
                    </div>
                  </div>
                  <div className="mt-6 p-4 bg-brand-beige/50 dark:bg-white/5 rounded-xl border border-brand-nude/30 dark:border-white/5">
                    <p className="text-sm text-brand-text/80 dark:text-white/70 italic">"{record.notes}"</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Routine' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {routine.map((r, i) => (
                <div key={i} className="glass-panel p-6 border border-brand-nude/30 dark:border-white/5">
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${r.step === 'AM' ? 'bg-brand-gold text-white' : 'bg-brand-dark text-white'}`}>
                      {r.step}
                    </span>
                    <h3 className="font-medium text-brand-dark dark:text-white">{r.step === 'AM' ? 'Morning Routine' : 'Evening Routine'}</h3>
                  </div>
                  <div className="space-y-3">
                    {r.items.map((item, j) => (
                      <motion.div
                        key={j}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: j * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl border border-brand-nude/50 dark:border-white/10 hover:bg-brand-beige/50 dark:hover:bg-white/5 transition cursor-pointer group bg-white/40 dark:bg-transparent"
                      >
                        <span className="w-6 h-6 rounded-full bg-brand-blush/20 dark:bg-brand-blush/10 text-brand-dark dark:text-brand-blush text-xs flex items-center justify-center font-semibold flex-shrink-0">
                          {j + 1}
                        </span>
                        <span className="text-sm text-brand-dark dark:text-white flex-1">{item}</span>
                        <ArrowRight size={14} className="text-brand-text/30 group-hover:text-brand-gold transition" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'Shop' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="col-span-full mb-2">
                <h3 className="font-medium text-brand-dark dark:text-white">Recommended for Your Routine</h3>
                <p className="text-sm text-brand-text dark:text-white/60">Restock your prescribed products directly.</p>
              </div>
              {SHOP_ITEMS.map((item, i) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-panel p-4 flex flex-col border border-brand-nude/30 dark:border-white/5 group"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden mb-4 bg-brand-beige/50 dark:bg-black/20">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition duration-500" />
                  </div>
                  <p className="text-[10px] text-brand-text dark:text-white/50 uppercase tracking-widest font-semibold mb-1">{item.category}</p>
                  <h4 className="font-medium text-brand-dark dark:text-white text-sm mb-2 line-clamp-1">{item.name}</h4>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-semibold text-brand-dark dark:text-white">{item.price}</span>
                    <button 
                      onClick={() => handleAddToCart(item)}
                      className="bg-brand-beige dark:bg-white/10 text-brand-dark dark:text-white p-2 rounded-lg hover:bg-brand-blush hover:text-white transition"
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showModal && <BookingModal onClose={() => setShowModal(false)} onSave={handleBook} />}
      </AnimatePresence>
    </div>
  );
};

export default ClientPortal;
