import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Image as ImageIcon, Plus, Search, X, Upload } from 'lucide-react';

const INITIAL_RECORDS = [
  {
    id: 1,
    client: 'Esther Ogwu',
    treatment: 'Acne Clearing Protocol',
    duration: '8 Weeks',
    before: 'https://images.unsplash.com/photo-1512496015851-a1fbcf69b0fa?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1542038383-7c8702b8dce4?w=400&q=80',
    notes: 'Incredible results after 8 Weeks of the Acne Clearing Protocol. Patient shows significant reduction in active lesions and overall texture improvement.'
  },
  {
    id: 2,
    client: 'Aisha Bello',
    treatment: 'Hyperpigmentation Peel',
    duration: '4 Weeks',
    before: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?w=400&q=80',
    after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    notes: 'Skin tone has evened out considerably. Dark spots are fading.'
  }
];

const UploadModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({ client: '', treatment: '', duration: '', notes: '' });
  const [beforeImg, setBeforeImg] = useState(null);
  const [afterImg, setAfterImg] = useState(null);

  const beforeRef = useRef(null);
  const afterRef = useRef(null);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleFile = (e, setter) => {
    const file = e.target.files?.[0];
    if (file) {
      setter(URL.createObjectURL(file));
    }
  };

  const handleSave = () => {
    if (!form.client || !form.treatment || !beforeImg || !afterImg) return;
    onSave({
      id: Date.now(),
      ...form,
      before: beforeImg,
      after: afterImg
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-2xl p-8 overflow-y-auto max-h-[90vh]">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">Upload Progression Record</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Client Name</label>
            <input type="text" placeholder="e.g. Joy Okafor" value={form.client} onChange={e => set('client', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Treatment Name</label>
            <input type="text" placeholder="e.g. Chemical Peel" value={form.treatment} onChange={e => set('treatment', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Duration/Timeline</label>
            <input type="text" placeholder="e.g. 6 Weeks" value={form.duration} onChange={e => set('duration', e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          {/* Before Image */}
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Before Picture</label>
            <div 
              onClick={() => beforeRef.current?.click()}
              className="h-40 border-2 border-dashed border-brand-nude/80 dark:border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-brand-beige/50 dark:hover:bg-white/5 transition overflow-hidden relative group"
            >
              {beforeImg ? (
                <>
                  <img src={beforeImg} alt="Before preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <span className="text-white text-sm font-medium">Change Photo</span>
                  </div>
                </>
              ) : (
                <>
                  <Upload className="text-brand-dark dark:text-white/40 mb-2" size={24} />
                  <span className="text-xs text-brand-text dark:text-white/50">Click to upload Before</span>
                </>
              )}
            </div>
            <input type="file" accept="image/*" ref={beforeRef} onChange={e => handleFile(e, setBeforeImg)} className="hidden" />
          </div>

          {/* After Image */}
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">After Picture</label>
            <div 
              onClick={() => afterRef.current?.click()}
              className="h-40 border-2 border-dashed border-brand-nude/80 dark:border-white/20 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-brand-beige/50 dark:hover:bg-white/5 transition overflow-hidden relative group"
            >
              {afterImg ? (
                <>
                  <img src={afterImg} alt="After preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <span className="text-white text-sm font-medium">Change Photo</span>
                  </div>
                </>
              ) : (
                <>
                  <Upload className="text-brand-dark dark:text-white/40 mb-2" size={24} />
                  <span className="text-xs text-brand-text dark:text-white/50">Click to upload After</span>
                </>
              )}
            </div>
            <input type="file" accept="image/*" ref={afterRef} onChange={e => handleFile(e, setAfterImg)} className="hidden" />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Clinical Notes (Optional)</label>
          <textarea rows={3} placeholder="Describe the progression and results..." value={form.notes} onChange={e => set('notes', e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition resize-none" />
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude dark:border-white/20 text-brand-text dark:text-white/70 text-sm hover:bg-brand-beige dark:hover:bg-white/5 transition">Cancel</button>
          <button 
            onClick={handleSave} 
            disabled={!form.client || !form.treatment || !beforeImg || !afterImg}
            className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Record
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const BeforeAfter = () => {
  const [records, setRecords] = useState(INITIAL_RECORDS);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filteredRecords = records.filter(r => 
    r.client.toLowerCase().includes(search.toLowerCase()) || 
    r.treatment.toLowerCase().includes(search.toLowerCase())
  );

  const handleSave = (newRecord) => {
    setRecords([newRecord, ...records]);
    setShowModal(false);
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Skin Progression</h2>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm"
        >
          <Plus size={18} /> Upload New Record
        </button>
      </div>

      <div className="glass-panel p-6 mb-6">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/40" size={18} />
          <input 
            type="text" 
            placeholder="Search by client or treatment..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 focus:outline-none focus:border-brand-blush text-sm dark:text-white placeholder:text-brand-text/40 dark:placeholder:text-white/30"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredRecords.map((record, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              key={record.id}
              className="glass-panel p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-blush/20 flex items-center justify-center text-brand-dark dark:text-white font-medium">
                    {record.client.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-medium text-brand-dark dark:text-white">{record.client}</h3>
                    <p className="text-xs text-brand-text dark:text-white/60">{record.treatment} • {record.duration}</p>
                  </div>
                </div>
                <button className="text-brand-gold hover:text-brand-dark dark:hover:text-white text-sm font-medium transition">
                  View Timeline
                </button>
              </div>

              <div className="flex items-center gap-2 w-full">
                <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm group bg-brand-beige/20 dark:bg-black/20">
                  <img src={record.before} alt="Before" className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#1a1015]/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-brand-dark dark:text-white shadow-sm">
                    Before
                  </div>
                </div>
                <div className="w-10 flex flex-col items-center justify-center text-brand-gold flex-shrink-0">
                  <ArrowRight size={24} />
                </div>
                <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm group bg-brand-beige/20 dark:bg-black/20">
                  <img src={record.after} alt="After" className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 right-4 bg-brand-nude/90 dark:bg-[#1a1015]/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-semibold text-brand-dark dark:text-white shadow-sm">
                    After
                  </div>
                </div>
              </div>
              
              {record.notes && (
                <div className="mt-6 p-4 bg-brand-beige/50 dark:bg-white/5 rounded-xl border border-brand-nude/30 dark:border-white/5">
                  <p className="text-sm text-brand-text/80 dark:text-white/70 italic">
                    "{record.notes}"
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-12 text-brand-text dark:text-white/40">
          No records found matching your search.
        </div>
      )}

      <AnimatePresence>
        {showModal && <UploadModal onClose={() => setShowModal(false)} onSave={handleSave} />}
      </AnimatePresence>
    </div>
  );
};

export default BeforeAfter;
