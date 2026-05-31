import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, CalendarDays, Users, Image as ImageIcon,
  Package, MessageSquareText, BarChart3, Settings,
  Sparkles, UserCircle, ShoppingBag, MessageCircle,
  DollarSign, UserCog, LogOut
} from 'lucide-react';

import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = React.useContext(AuthContext);
  const navigate = useNavigate();
  const role = (user?.role || 'client').toLowerCase();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const allNavItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['admin', 'staff'] },
    { name: 'Appointments', path: '/appointments', icon: CalendarDays, roles: ['admin', 'staff', 'client'] },
    { name: 'Clients', path: '/clients', icon: Users, roles: ['admin', 'staff'] },
    { name: 'Before & After', path: '/before-after', icon: ImageIcon, roles: ['admin', 'staff'] },
    { name: 'Inventory', path: '/inventory', icon: Package, roles: ['admin', 'staff'] },
    { name: 'CRM', path: '/crm', icon: MessageSquareText, roles: ['admin'] },
    { name: 'Financial', path: '/financial', icon: DollarSign, roles: ['admin'] },
    { name: 'Staff', path: '/staff', icon: UserCog, roles: ['admin'] },
    { name: 'Reports', path: '/reports', icon: BarChart3, roles: ['admin', 'staff'] },
    { name: 'AI Analysis', path: '/ai-skin', icon: Sparkles, roles: ['admin', 'staff'] },
    { name: 'Messages', path: '/messages', icon: MessageCircle, roles: ['admin', 'staff', 'client'], badge: 3 },
    { name: 'Client Portal', path: '/portal', icon: UserCircle, roles: ['client', 'admin'] },
    { name: 'Shop', path: '/shop', icon: ShoppingBag, roles: ['admin', 'staff', 'client'] },
    { name: 'Settings', path: '/settings', icon: Settings, roles: ['admin', 'staff', 'client'] },
  ];

  const navItems = allNavItems.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 bg-white/60 dark:bg-[#1a1015]/80 backdrop-blur-xl border-r border-white/50 dark:border-white/5 h-full flex flex-col shadow-[4px_0_24px_rgba(232,180,184,0.1)] z-20">
      {/* Logo */}
      <div className="p-6 flex items-center justify-center border-b border-brand-blush/20 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white font-serif font-bold text-xl shadow-sm">
            B
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-brand-dark dark:text-white font-semibold text-xl leading-none">BareSkin</span>
            <span className="text-brand-gold text-[10px] tracking-widest uppercase mt-1">Clinic</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-brand-blush to-brand-nude text-white shadow-md font-medium'
                  : 'text-brand-text dark:text-white/60 hover:bg-white/60 dark:hover:bg-white/5 hover:text-brand-dark dark:hover:text-white'
              }`
            }
          >
            <item.icon size={18} className="stroke-[1.5] flex-shrink-0" />
            <span className="text-sm truncate flex-1">{item.name}</span>
            {item.badge && (
              <span className="w-5 h-5 bg-brand-blush text-white text-[10px] font-bold rounded-full flex items-center justify-center flex-shrink-0">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      {/* Bottom: User card + Logout */}
      <div className="p-3 border-t border-brand-blush/20 dark:border-white/5">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/60 dark:hover:bg-white/5 transition group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
            {user ? `${user.firstName?.[0] || ''}${user.lastName?.[0] || ''}`.toUpperCase() || 'AU' : 'AU'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-brand-dark dark:text-white truncate">
              {user ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'Admin User' : 'Admin User'}
            </p>
            <p className="text-[10px] text-brand-text dark:text-white/40 truncate">
              {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1).toLowerCase() : 'Administrator'}
            </p>
          </div>
          <button
            onClick={handleLogout}
            title="Sign out"
            className="p-1.5 rounded-lg text-brand-text/50 dark:text-white/30 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition opacity-0 group-hover:opacity-100"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
