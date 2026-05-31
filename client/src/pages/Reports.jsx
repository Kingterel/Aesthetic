import React from 'react';
import { BarChart3, TrendingUp, Download, Users, ShoppingBag, CalendarDays, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 1200000, expenses: 400000 },
  { month: 'Feb', revenue: 1450000, expenses: 380000 },
  { month: 'Mar', revenue: 1800000, expenses: 520000 },
  { month: 'Apr', revenue: 1650000, expenses: 450000 },
  { month: 'May', revenue: 2100000, expenses: 600000 },
  { month: 'Jun', revenue: 2450000, expenses: 700000 },
];

const serviceData = [
  { name: 'Microneedling', value: 30, color: '#C4848A' },
  { name: 'Chemical Peel', value: 25, color: '#E8B4B8' },
  { name: 'Acne Treatment', value: 20, color: '#D4A373' },
  { name: 'HydraFacial', value: 15, color: '#F5D6D8' },
  { name: 'Others', value: 10, color: '#FAF6F2' },
];

const topClients = [
  { name: 'Aisha Bello', spent: '₦850,000', visits: 26 },
  { name: 'Esther Ogwu', spent: '₦450,000', visits: 12 },
  { name: 'Ngozi Emeka', spent: '₦680,000', visits: 18 },
  { name: 'Chinwe Okafor', spent: '₦320,000', visits: 9 },
];

const StatCard = ({ label, value, change, icon: Icon, accent }) => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
    className="glass-panel p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${accent}`}>
      <Icon size={22} />
    </div>
    <div className="flex-1">
      <p className="text-xs text-brand-text dark:text-white/40 mb-0.5">{label}</p>
      <p className="text-xl font-semibold text-brand-dark dark:text-white">{value}</p>
    </div>
    {change && (
      <span className="flex items-center text-green-500 text-xs font-medium">
        <ArrowUpRight size={14} />{change}
      </span>
    )}
  </motion.div>
);

const Reports = () => {
  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Analytics & Reports</h2>
          <p className="text-sm text-brand-text dark:text-white/40 mt-0.5">Performance overview — Jan to Jun 2026</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">
          <Download size={16} /> Export Report
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Revenue" value="₦10.65M" change="+18%" icon={TrendingUp} accent="bg-brand-nude/30 text-brand-dark dark:text-white" />
        <StatCard label="Appointments" value="624" change="+12%" icon={CalendarDays} accent="bg-blue-50 text-blue-500 dark:bg-blue-900/20" />
        <StatCard label="New Clients" value="124" change="+8%" icon={Users} accent="bg-green-50 text-green-500 dark:bg-green-900/20" />
        <StatCard label="Product Sales" value="₦2.1M" change="+22%" icon={ShoppingBag} accent="bg-brand-gold/10 text-brand-gold" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass-panel p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-semibold text-brand-dark dark:text-white">Revenue vs Expenses</h3>
            <div className="flex gap-4 text-xs text-brand-text dark:text-white/40">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-brand-dark inline-block" />Revenue</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-brand-nude inline-block" />Expenses</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#888' }} />
                <YAxis hide />
                <Tooltip formatter={(v) => `₦${(v / 1000).toFixed(0)}k`} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="revenue" stroke="#C4848A" fill="#E8B4B8" fillOpacity={0.3} strokeWidth={2} />
                <Area type="monotone" dataKey="expenses" stroke="#D4A373" fill="#F5D6D8" fillOpacity={0.2} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Breakdown */}
        <div className="glass-panel p-6">
          <h3 className="font-semibold text-brand-dark dark:text-white mb-4">Service Breakdown</h3>
          <div className="h-48 mb-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={serviceData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {serviceData.map((s) => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-brand-text dark:text-white/50">{s.name}</span>
                </div>
                <span className="font-medium text-brand-dark dark:text-white">{s.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Clients */}
      <div className="glass-panel p-6">
        <h3 className="font-semibold text-brand-dark dark:text-white mb-4">Top Spending Clients</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-brand-nude/50 dark:border-white/10 text-xs text-brand-text dark:text-white/40 uppercase tracking-wide">
                <th className="pb-3 font-medium">Client</th>
                <th className="pb-3 font-medium">Total Visits</th>
                <th className="pb-3 font-medium">Total Spent</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {topClients.map((c, i) => (
                <tr key={i} className="border-b border-brand-nude/30 dark:border-white/5 hover:bg-brand-beige/30 dark:hover:bg-white/5 transition">
                  <td className="py-3 text-sm font-medium text-brand-dark dark:text-white">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white text-xs font-bold">
                        {c.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      {c.name}
                    </div>
                  </td>
                  <td className="py-3 text-sm text-brand-text dark:text-white/50">{c.visits} visits</td>
                  <td className="py-3 text-sm font-semibold text-brand-gold">{c.spent}</td>
                  <td className="py-3">
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-brand-gold/10 text-brand-gold border border-brand-gold/20">VIP</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
