import React, { useState, useRef, useEffect } from 'react';
import { Plus, Bell, Search, User, Sun, Moon, X, LogOut, Settings, ChevronRight, CalendarPlus, UserPlus, Package, BarChart3 } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const NOTIFICATIONS = [
  { id: 1, type: 'appointment', text: 'New appointment booked by Aisha Bello', time: '2 min ago', unread: true },
  { id: 2, type: 'alert', text: 'Low stock alert: Vitamin C Serum (3 left)', time: '15 min ago', unread: true },
  { id: 3, type: 'info', text: 'Monthly revenue report is ready', time: '1 hr ago', unread: true },
  { id: 4, type: 'appointment', text: 'Esther Ogwu confirmed her appointment', time: '3 hrs ago', unread: false },
];

const QUICK_ACTIONS = [
  { label: 'New Appointment', icon: CalendarPlus, path: '/appointments' },
  { label: 'Add Client', icon: UserPlus, path: '/clients' },
  { label: 'Add Product', icon: Package, path: '/inventory' },
  { label: 'View Reports', icon: BarChart3, path: '/reports' },
];

const SEARCH_SUGGESTIONS = [
  'Esther Ogwu', 'Aisha Bello', 'Appointments', 'HydraFacial', 'Inventory', 'Reports', 'Clients',
];

function useOutsideClick(ref, handler) {
  useEffect(() => {
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handler();
    };
    document.addEventListener('mousedown', listener);
    return () => document.removeEventListener('mousedown', listener);
  }, [ref, handler]);
}

const Topbar = () => {
  const { isDark, setIsDark } = useTheme();
  const { user, logout } = React.useContext(AuthContext);
  const navigate = useNavigate();

  const [showNotifs, setShowNotifs] = useState(false);
  const [showQuick, setShowQuick] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const notifsRef = useRef(null);
  const quickRef = useRef(null);
  const profileRef = useRef(null);
  const searchRef = useRef(null);

  useOutsideClick(notifsRef, () => setShowNotifs(false));
  useOutsideClick(quickRef, () => setShowQuick(false));
  useOutsideClick(profileRef, () => setShowProfile(false));
  useOutsideClick(searchRef, () => setShowSearch(false));

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, unread: false })));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userInitials = user
    ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() || 'AU'
    : 'AU';
  const displayName = user
    ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Admin User'
    : 'Admin User';
  const displayRole = user?.role
    ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase()
    : 'Administrator';

  const filteredSuggestions = searchVal
    ? SEARCH_SUGGESTIONS.filter(s => s.toLowerCase().includes(searchVal.toLowerCase()))
    : SEARCH_SUGGESTIONS;

  return (
    <header className="h-20 px-8 flex items-center justify-between bg-white/80 dark:bg-[#1a1015]/80 backdrop-blur-md border border-white/50 dark:border-white/5 shadow-soft mx-6 mt-4 z-20 rounded-2xl relative">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-medium text-brand-dark dark:text-white tracking-wide">
          Aesthetic Clinic Management System
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Dark Mode Toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="w-9 h-9 rounded-full bg-brand-beige dark:bg-white/10 flex items-center justify-center text-brand-dark dark:text-white hover:bg-brand-blush/20 transition-colors"
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Action buttons row */}
        <div className="flex items-center gap-2 bg-white/50 dark:bg-white/5 px-2 py-1.5 rounded-full border border-white dark:border-white/10">
          
          {/* Quick Add */}
          <div className="relative" ref={quickRef}>
            <button
              onClick={() => { setShowQuick(v => !v); setShowNotifs(false); setShowProfile(false); setShowSearch(false); }}
              className="w-8 h-8 rounded-full bg-brand-blush text-white flex items-center justify-center hover:bg-brand-dark transition-colors shadow-sm"
              title="Quick Add"
            >
              <Plus size={18} strokeWidth={2.5} />
            </button>
            {showQuick && (
              <div className="absolute right-0 top-12 w-52 bg-white dark:bg-[#1a1015] border border-brand-nude/50 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50">
                <p className="text-[10px] font-semibold text-brand-text dark:text-white/30 uppercase tracking-widest px-4 pt-4 pb-2">Quick Actions</p>
                {QUICK_ACTIONS.map(action => (
                  <button
                    key={action.label}
                    onClick={() => { navigate(action.path); setShowQuick(false); }}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm text-brand-dark dark:text-white hover:bg-brand-beige dark:hover:bg-white/5 transition"
                  >
                    <div className="flex items-center gap-3">
                      <action.icon size={16} className="text-brand-blush" />
                      {action.label}
                    </div>
                    <ChevronRight size={14} className="text-brand-text/30" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative" ref={notifsRef}>
            <button
              onClick={() => { setShowNotifs(v => !v); setShowQuick(false); setShowProfile(false); setShowSearch(false); }}
              className="w-8 h-8 rounded-full text-brand-text dark:text-white/70 hover:bg-white dark:hover:bg-white/10 flex items-center justify-center transition-colors relative"
              title="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full" />
              )}
            </button>
            {showNotifs && (
              <div className="absolute right-0 top-12 w-80 bg-white dark:bg-[#1a1015] border border-brand-nude/50 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="flex justify-between items-center px-4 py-4 border-b border-brand-nude/30 dark:border-white/10">
                  <p className="font-semibold text-brand-dark dark:text-white text-sm">Notifications</p>
                  <div className="flex items-center gap-3">
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-[11px] text-brand-gold hover:text-brand-dark dark:hover:text-white transition">
                        Mark all read
                      </button>
                    )}
                    <button onClick={() => setShowNotifs(false)} className="text-brand-text dark:text-white/50 hover:text-brand-dark dark:hover:text-white transition">
                      <X size={16} />
                    </button>
                  </div>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className={`flex gap-3 px-4 py-3 border-b border-brand-nude/20 dark:border-white/5 cursor-pointer hover:bg-brand-beige/50 dark:hover:bg-white/5 transition ${n.unread ? 'bg-brand-nude/10 dark:bg-brand-blush/5' : ''}`}
                      onClick={() => setNotifications(prev => prev.map(t => t.id === n.id ? { ...t, unread: false } : t))}
                    >
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${n.unread ? 'bg-brand-blush' : 'bg-transparent'}`} />
                      <div>
                        <p className="text-sm text-brand-dark dark:text-white/90 leading-snug">{n.text}</p>
                        <p className="text-xs text-brand-text dark:text-white/30 mt-0.5">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {unreadCount > 0 && (
                  <div className="px-4 py-2.5 text-center">
                    <span className="text-xs font-semibold text-brand-blush bg-brand-nude/20 px-3 py-1 rounded-full">
                      {unreadCount} unread
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search */}
          <div className="relative" ref={searchRef}>
            <button
              onClick={() => { setShowSearch(v => !v); setShowNotifs(false); setShowQuick(false); setShowProfile(false); }}
              className="w-8 h-8 rounded-full text-brand-text dark:text-white/70 hover:bg-white dark:hover:bg-white/10 flex items-center justify-center transition-colors"
              title="Search"
            >
              <Search size={18} />
            </button>
            {showSearch && (
              <div className="absolute right-0 top-12 w-72 bg-white dark:bg-[#1a1015] border border-brand-nude/50 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-brand-nude/30 dark:border-white/10">
                  <Search size={16} className="text-brand-text dark:text-white/40" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search clients, services..."
                    value={searchVal}
                    onChange={e => setSearchVal(e.target.value)}
                    className="flex-1 text-sm text-brand-dark dark:text-white bg-transparent outline-none placeholder:text-brand-text/50 dark:placeholder:text-white/30"
                  />
                  {searchVal && (
                    <button onClick={() => setSearchVal('')} className="text-brand-text dark:text-white/40 hover:text-brand-dark transition">
                      <X size={14} />
                    </button>
                  )}
                </div>
                <div className="py-2">
                  <p className="text-[10px] font-semibold text-brand-text dark:text-white/30 uppercase tracking-widest px-4 py-2">
                    {searchVal ? 'Results' : 'Suggestions'}
                  </p>
                  {filteredSuggestions.length > 0 ? filteredSuggestions.map(s => (
                    <button
                      key={s}
                      onClick={() => { setSearchVal(s); }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-brand-dark dark:text-white hover:bg-brand-beige dark:hover:bg-white/5 transition text-left"
                    >
                      <Search size={13} className="text-brand-blush flex-shrink-0" />
                      {s}
                    </button>
                  )) : (
                    <p className="px-4 py-4 text-sm text-brand-text dark:text-white/40 text-center">No results found</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => { setShowProfile(v => !v); setShowNotifs(false); setShowQuick(false); setShowSearch(false); }}
            className="flex items-center gap-3 pl-4 border-l border-brand-nude dark:border-white/10 hover:opacity-80 transition"
            title="Profile"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush border-2 border-white shadow-sm flex items-center justify-center text-white font-semibold text-sm">
              {userInitials}
            </div>
          </button>
          {showProfile && (
            <div className="absolute right-0 top-14 w-60 bg-white dark:bg-[#1a1015] border border-brand-nude/50 dark:border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden">
              <div className="px-5 py-4 border-b border-brand-nude/30 dark:border-white/10">
                <p className="font-semibold text-brand-dark dark:text-white text-sm">{displayName}</p>
                <p className="text-xs text-brand-text dark:text-white/40 mt-0.5">{displayRole} · BareSkin Clinic</p>
              </div>
              <div className="py-2">
                <button
                  onClick={() => { navigate('/settings'); setShowProfile(false); }}
                  className="w-full flex items-center gap-3 px-5 py-3 text-sm text-brand-dark dark:text-white hover:bg-brand-beige dark:hover:bg-white/5 transition"
                >
                  <Settings size={16} className="text-brand-blush" />
                  Account Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-5 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
