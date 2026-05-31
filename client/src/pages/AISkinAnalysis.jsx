import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, Camera, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

const skinConcerns = [
  { label: 'Acne & Breakouts', severity: 'Moderate', color: 'text-orange-500' },
  { label: 'Hyperpigmentation', severity: 'Mild', color: 'text-yellow-500' },
  { label: 'Dehydration', severity: 'Low', color: 'text-blue-400' },
  { label: 'Fine Lines', severity: 'Minimal', color: 'text-green-500' },
];

const recommendedTreatments = [
  'HydraFacial Deep Cleanse (6 sessions)',
  'Chemical Peel - Salicylic Acid Series',
  'LED Light Therapy - Blue Wavelength',
];

const recommendedProducts = [
  'Vitamin C Brightening Serum',
  'Niacinamide 10% + Zinc Serum',
  'SPF 50+ Daily Protection Mist',
];

const AISkinAnalysis = () => {
  const [stage, setStage] = useState('upload'); // upload | scanning | results
  const [imagePreview, setImagePreview] = useState(null);
  const fileRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result);
      setStage('ready');
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    setStage('scanning');
    setTimeout(() => setStage('results'), 3500);
  };

  const handleReset = () => {
    setStage('upload');
    setImagePreview(null);
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="text-brand-gold" size={22} />
            <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">AI Skin Analysis</h2>
            <span className="text-[10px] px-2 py-0.5 bg-brand-gold/20 text-brand-gold rounded-full font-semibold tracking-wide uppercase">Beta</span>
          </div>
          <p className="text-sm text-brand-text dark:text-white/60">Upload a clear photo to receive your personalised skin assessment and treatment plan.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Upload / Scanner */}
        <div className="glass-panel p-8 flex flex-col items-center justify-center min-h-[480px] relative overflow-hidden dark:bg-white/5 dark:border-white/10">
          {/* Decorative rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {[1, 2, 3].map((r) => (
              <motion.div
                key={r}
                className="absolute rounded-full border border-brand-blush/20 dark:border-brand-blush/10"
                style={{ width: `${r * 180}px`, height: `${r * 180}px` }}
                animate={stage === 'scanning' ? { scale: [1, 1.05, 1], opacity: [0.4, 0.8, 0.4] } : {}}
                transition={{ repeat: Infinity, duration: 1.5, delay: r * 0.3 }}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {stage === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center gap-4 z-10"
              >
                <div className="w-24 h-24 rounded-full bg-brand-nude/30 flex items-center justify-center text-brand-dark">
                  <Camera size={40} strokeWidth={1.5} />
                </div>
                <h3 className="font-medium text-brand-dark dark:text-white text-lg">Upload Skin Photo</h3>
                <p className="text-sm text-brand-text dark:text-white/60 text-center max-w-xs">
                  Use a well-lit, front-facing photo for the most accurate analysis. No makeup recommended.
                </p>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                <button
                  onClick={() => fileRef.current.click()}
                  className="mt-2 bg-brand-dark text-white px-6 py-3 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-md"
                >
                  <Upload size={18} /> Choose Photo
                </button>
              </motion.div>
            )}

            {stage === 'ready' && (
              <motion.div
                key="ready"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-6 z-10 w-full"
              >
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img src={imagePreview} alt="Uploaded skin" className="w-full h-full object-cover" />
                </div>
                <div className="flex gap-3">
                  <button onClick={handleReset} className="px-4 py-2 border border-brand-nude rounded-xl text-sm text-brand-text hover:bg-brand-beige transition">
                    Change Photo
                  </button>
                  <button
                    onClick={handleAnalyze}
                    className="px-6 py-2 bg-brand-dark text-white rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-md"
                  >
                    <Sparkles size={16} /> Analyse My Skin
                  </button>
                </div>
              </motion.div>
            )}

            {stage === 'scanning' && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-6 z-10 w-full"
              >
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img src={imagePreview} alt="Analysing" className="w-full h-full object-cover" />
                  {/* Scanning beam */}
                  <motion.div
                    className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ repeat: Infinity, duration: 1.8, ease: 'linear' }}
                  />
                  <div className="absolute inset-0 bg-brand-dark/20 backdrop-blur-[1px]" />
                </div>
                <div className="text-center">
                  <motion.p
                    className="font-medium text-brand-dark dark:text-white text-lg"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                  >
                    Analysing your skin...
                  </motion.p>
                  <p className="text-sm text-brand-text dark:text-white/60 mt-1">Detecting concerns, hydration levels & texture</p>
                </div>
              </motion.div>
            )}

            {stage === 'results' && (
              <motion.div
                key="results-img"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-4 z-10 w-full"
              >
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-lg">
                  <img src={imagePreview} alt="Result" className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-green-400 text-white text-[10px] px-2 py-1 rounded-full font-bold flex items-center gap-1">
                    <CheckCircle size={12} /> Analysis Complete
                  </div>
                </div>
                <button onClick={handleReset} className="text-sm text-brand-text hover:text-brand-dark transition underline underline-offset-2">
                  Analyse another photo
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Results Panel */}
        <div className="space-y-6">
          <AnimatePresence>
            {stage === 'results' ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {/* Skin Score */}
                <div className="glass-panel p-6 flex items-center gap-6 dark:bg-white/5 dark:border-white/10">
                  <div className="relative w-24 h-24 flex-shrink-0">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="#F5D6D8" strokeWidth="2.5" />
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="#C4848A" strokeWidth="2.5"
                        strokeDasharray="72 100" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-2xl font-bold text-brand-dark dark:text-white">72</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-brand-dark dark:text-white text-lg">Overall Skin Score</h3>
                    <p className="text-sm text-brand-text dark:text-white/60 mt-1">Your skin is in <strong>Good</strong> condition with some areas needing attention.</p>
                  </div>
                </div>

                {/* Detected Concerns */}
                <div className="glass-panel p-6 dark:bg-white/5 dark:border-white/10">
                  <h3 className="font-medium text-brand-dark dark:text-white mb-4 flex items-center gap-2">
                    <AlertCircle size={18} className="text-brand-blush" /> Detected Concerns
                  </h3>
                  <div className="space-y-3">
                    {skinConcerns.map((c, i) => (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={i}
                        className="flex items-center justify-between p-3 rounded-xl bg-brand-beige/50 dark:bg-white/5"
                      >
                        <span className="text-sm text-brand-dark dark:text-white">{c.label}</span>
                        <span className={`text-xs font-semibold ${c.color}`}>{c.severity}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="glass-panel p-6 dark:bg-white/5 dark:border-white/10">
                  <h3 className="font-medium text-brand-dark dark:text-white mb-4 flex items-center gap-2">
                    <Sparkles size={18} className="text-brand-gold" /> Recommended Treatments
                  </h3>
                  <div className="space-y-2 mb-5">
                    {recommendedTreatments.map((t, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-brand-text dark:text-white/70">
                        <ArrowRight size={14} className="text-brand-blush flex-shrink-0" /> {t}
                      </div>
                    ))}
                  </div>
                  <h3 className="font-medium text-brand-dark dark:text-white mb-3">Recommended Products</h3>
                  <div className="space-y-2">
                    {recommendedProducts.map((p, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-brand-text dark:text-white/70">
                        <ArrowRight size={14} className="text-brand-gold flex-shrink-0" /> {p}
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-5 py-3 bg-brand-dark text-white rounded-xl text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">
                    Book Consultation Now
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="glass-panel p-8 h-full flex flex-col items-center justify-center text-center gap-4 min-h-[480px] dark:bg-white/5 dark:border-white/10"
              >
                <div className="w-20 h-20 rounded-full bg-brand-nude/20 flex items-center justify-center">
                  <Sparkles size={36} className="text-brand-gold" strokeWidth={1.5} />
                </div>
                <h3 className="font-medium text-brand-dark dark:text-white text-lg">Your Analysis Will Appear Here</h3>
                <p className="text-sm text-brand-text dark:text-white/60 max-w-xs">
                  Upload a clear photo and our AI will detect your skin concerns, score your skin health, and generate a personalised treatment and product plan.
                </p>
                <div className="flex gap-2 mt-2 flex-wrap justify-center">
                  {['Acne', 'Pigmentation', 'Hydration', 'Texture', 'Aging'].map((tag) => (
                    <span key={tag} className="text-xs bg-brand-blush/20 text-brand-dark px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AISkinAnalysis;
