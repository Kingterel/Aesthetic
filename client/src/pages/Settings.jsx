import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Palette, CreditCard, Globe, ChevronRight, Camera, LogOut } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

const sections = [
  { label: 'Profile & Account', icon: User },
  { label: 'Notifications', icon: Bell },
  { label: 'Security & Privacy', icon: Shield },
  { label: 'Appearance', icon: Palette },
  { label: 'Billing', icon: CreditCard },
  { label: 'Integrations', icon: Globe },
];

const Toggle = ({ defaultOn = true }) => {
  const [on, setOn] = useState(defaultOn);
  return (
    <button onClick={() => setOn(!on)} className={`w-11 h-6 rounded-full relative transition-colors ${on ? 'bg-brand-dark' : 'bg-gray-200 dark:bg-white/10'}`}>
      <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${on ? 'left-[22px]' : 'left-0.5'}`} />
    </button>
  );
};

const Settings = () => {
  const [activeSection, setActiveSection] = useState('Profile & Account');
  const { isDark, setIsDark } = useTheme();
  const { user, logout } = React.useContext(AuthContext);
  const toast = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() || 'BS' : 'SA';
  const fullName = user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Dr. Sarah Alade' : 'Dr. Sarah Alade';
  const displayRole = user?.role ? (user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase()) : 'Administrator';

  return (
    <div className="flex flex-col gap-6 pb-12">
      <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Settings</h2>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="glass-panel p-3 h-fit">
          {sections.map((s, i) => (
            <button
              key={s.label}
              onClick={() => setActiveSection(s.label)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeSection === s.label ? 'bg-brand-dark text-white' : 'text-brand-text dark:text-white/60 hover:bg-brand-beige dark:hover:bg-white/5 hover:text-brand-dark dark:hover:text-white'}`}
            >
              <div className="flex items-center gap-3">
                <s.icon size={16} className="flex-shrink-0" />
                {s.label}
              </div>
              <ChevronRight size={14} className="opacity-50" />
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'Profile & Account' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8">
              <h3 className="font-semibold text-brand-dark dark:text-white text-lg mb-6">Profile & Account</h3>

              {/* Avatar */}
              <div className="flex items-center gap-5 mb-8 pb-8 border-b border-brand-nude/50 dark:border-white/10">
                <div className="relative group cursor-pointer">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white font-serif text-2xl font-bold shadow-md">
                    {initials}
                  </div>
                  <div className="absolute inset-0 rounded-full bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                    <Camera size={20} className="text-white" />
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-brand-dark dark:text-white">{fullName}</h4>
                  <p className="text-sm text-brand-text dark:text-white/50">{displayRole} · BareSkin Clinic</p>
                  <button className="text-xs text-brand-gold mt-1 hover:text-brand-dark dark:hover:text-white transition">Change photo</button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[
                  { label: 'First Name', value: user?.firstName || 'Sarah' },
                  { label: 'Last Name', value: user?.lastName || 'Alade' },
                  { label: 'Email Address', value: user?.email || 'admin@bareskin.com' },
                  { label: 'Phone Number', value: user?.phone || '+234 801 234 5678' },
                  { label: 'Role', value: displayRole },
                  { label: 'Clinic Name', value: 'The BareSkin Clinic' },
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">{field.label}</label>
                    <input
                      defaultValue={field.value}
                      className="w-full px-4 py-3 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition"
                    />
                  </div>
                ))}
              </div>

              <button className="mt-6 px-6 py-2.5 bg-brand-dark text-white rounded-xl text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">
                Save Changes
              </button>
            </motion.div>
          )}

          {activeSection === 'Notifications' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8">
              <h3 className="font-semibold text-brand-dark dark:text-white text-lg mb-6">Notification Preferences</h3>
              <div className="space-y-4">
                {[
                  { label: 'New Appointment Booked', desc: 'Get notified when a client books an appointment', on: true },
                  { label: 'Appointment Reminders', desc: 'Reminders 24h before scheduled appointments', on: true },
                  { label: 'Low Stock Alerts', desc: 'Alert when product stock falls below threshold', on: true },
                  { label: 'New Client Registration', desc: 'Notify when a new client creates a portal account', on: false },
                  { label: 'Monthly Revenue Reports', desc: 'Receive automated financial summaries via email', on: true },
                  { label: 'Staff Schedule Changes', desc: 'Notify on any staff availability changes', on: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 rounded-xl border border-brand-nude/50 dark:border-white/10 hover:bg-brand-beige/30 dark:hover:bg-white/5 transition">
                    <div>
                      <p className="text-sm font-medium text-brand-dark dark:text-white">{item.label}</p>
                      <p className="text-xs text-brand-text dark:text-white/40 mt-0.5">{item.desc}</p>
                    </div>
                    <Toggle defaultOn={item.on} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'Appearance' && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8">
              <h3 className="font-semibold text-brand-dark dark:text-white text-lg mb-6">Appearance</h3>
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl border border-brand-nude/50 dark:border-white/10">
                  <div>
                    <p className="text-sm font-medium text-brand-dark dark:text-white">Dark Mode</p>
                    <p className="text-xs text-brand-text dark:text-white/40 mt-0.5">Switch between light and dark luxury themes</p>
                  </div>
                  <button onClick={() => setIsDark(!isDark)} className={`w-11 h-6 rounded-full relative transition-colors ${isDark ? 'bg-brand-dark' : 'bg-gray-200'}`}>
                    <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${isDark ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-medium text-brand-dark dark:text-white mb-3">Accent Color</p>
                  <div className="flex gap-3">
                    {['#C4848A', '#D4A373', '#9B7EC8', '#6BA8A5', '#C4845A'].map((color) => (
                      <button key={color} className="w-9 h-9 rounded-full border-2 border-white shadow-md hover:scale-110 transition-transform" style={{ backgroundColor: color }} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {!['Profile & Account', 'Notifications', 'Appearance'].includes(activeSection) && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-12 flex flex-col items-center justify-center text-center gap-4 min-h-64">
              <div className="w-14 h-14 rounded-2xl bg-brand-beige dark:bg-white/5 flex items-center justify-center text-brand-gold">
                {React.createElement(sections.find(s => s.label === activeSection)?.icon || User, { size: 28, strokeWidth: 1.5 })}
              </div>
              <h3 className="font-medium text-brand-dark dark:text-white">{activeSection}</h3>
              <p className="text-sm text-brand-text dark:text-white/40 max-w-xs">This section is being configured for your clinic. Contact support for custom setup.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
