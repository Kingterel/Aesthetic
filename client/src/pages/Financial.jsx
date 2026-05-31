import React, { useState, useMemo } from 'react';
import { Download, TrendingUp, DollarSign, CreditCard, ArrowUpRight, ArrowDownRight, Plus, X } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';
import { useTheme } from '../context/ThemeContext';

const INITIAL_TRANSACTIONS = [
  { id: 1, type: 'Income', name: 'Esther Ogwu - Hydrafacial', amount: 85000, date: 'Today, 2:30 PM' },
  { id: 2, type: 'Expense', name: 'Supplier - SkinCeuticals Restock', amount: 450000, date: 'Yesterday' },
  { id: 3, type: 'Income', name: 'Aisha Bello - Retail Products', amount: 42000, date: 'Yesterday' },
  { id: 4, type: 'Income', name: 'Online Booking Deposit', amount: 15000, date: 'Mon, 10:00 AM' },
];

const WEEKLY_DATA = [
  { name: 'Mon', income: 450000, expense: 120000 },
  { name: 'Tue', income: 380000, expense: 90000 },
  { name: 'Wed', income: 520000, expense: 150000 },
  { name: 'Thu', income: 490000, expense: 110000 },
  { name: 'Fri', income: 680000, expense: 200000 },
  { name: 'Sat', income: 850000, expense: 250000 },
  { name: 'Sun', income: 210000, expense: 80000 },
];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

const NewTransactionModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({ type: 'Income', name: '', amount: '' });

  const handleSave = () => {
    if (!form.name || !form.amount) return;
    onSave({
      id: Date.now(),
      type: form.type,
      name: form.name,
      amount: Number(form.amount),
      date: 'Just now'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">Record Transaction</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Transaction Type</label>
            <div className="flex gap-2">
              <button 
                onClick={() => setForm({ ...form, type: 'Income' })}
                className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${form.type === 'Income' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-2 border-green-200 dark:border-green-800' : 'bg-brand-beige/50 dark:bg-white/5 text-brand-text dark:text-white/50 border-2 border-transparent hover:bg-brand-beige dark:hover:bg-white/10'}`}
              >Income</button>
              <button 
                onClick={() => setForm({ ...form, type: 'Expense' })}
                className={`flex-1 py-2 rounded-xl text-sm font-medium transition ${form.type === 'Expense' ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-2 border-red-200 dark:border-red-800' : 'bg-brand-beige/50 dark:bg-white/5 text-brand-text dark:text-white/50 border-2 border-transparent hover:bg-brand-beige dark:hover:bg-white/10'}`}
              >Expense</button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Description</label>
            <input type="text" placeholder="e.g. Chemical Peel - Sarah" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
          <div>
            <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">Amount (₦)</label>
            <input type="number" placeholder="e.g. 50000" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude dark:border-white/20 text-brand-text dark:text-white/70 text-sm hover:bg-brand-beige dark:hover:bg-white/5 transition">Cancel</button>
          <button 
            onClick={handleSave} 
            disabled={!form.name || !form.amount}
            className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Save Transaction
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const Financial = () => {
  const toast = useToast();
  const { isDark } = useTheme();
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [showModal, setShowModal] = useState(false);

  const handleExport = () => {
    toast({ type: 'success', message: 'Financial report generated and downloading...' });
  };

  const handleSaveTransaction = (txn) => {
    setTransactions([txn, ...transactions]);
    setShowModal(false);
    toast({ type: 'success', message: `${txn.type} recorded successfully` });
  };

  // Calculate totals from weekly mock data for chart + dynamic recent transactions
  const chartIncome = WEEKLY_DATA.reduce((sum, d) => sum + d.income, 0);
  const chartExpense = WEEKLY_DATA.reduce((sum, d) => sum + d.expense, 0);

  // Add recent dynamic transactions to totals for demo purposes
  const recentIncome = transactions.filter(t => t.type === 'Income').reduce((sum, t) => sum + t.amount, 0);
  const recentExpense = transactions.filter(t => t.type === 'Expense').reduce((sum, t) => sum + t.amount, 0);

  const totalRevenue = chartIncome + recentIncome - 142000; // subtract initial mock overlaps for realistic demo
  const totalExpenses = chartExpense + recentExpense - 450000;
  const netProfit = totalRevenue - totalExpenses;

  // Chart Colors based on theme
  const incomeColor = '#C4848A';
  const incomeFill = isDark ? '#C4848A50' : '#E8B4B8';
  const expenseColor = isDark ? '#4b5563' : '#cbd5e1';
  const expenseFill = isDark ? '#374151' : '#f1f5f9';

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Financial Management</h2>
        <div className="flex items-center gap-3">
          <button onClick={() => setShowModal(true)} className="bg-brand-dark text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
            <Plus size={18} /> Add Transaction
          </button>
          <button onClick={handleExport} className="bg-white dark:bg-[#1a1015] border border-brand-nude dark:border-white/10 text-brand-dark dark:text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-beige dark:hover:bg-white/5 transition shadow-sm hidden sm:flex">
            <Download size={18} /> Export
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-100 dark:bg-green-900/20 rounded-full opacity-50 blur-xl"></div>
          <p className="text-sm text-brand-text dark:text-white/60 mb-1">Total Revenue</p>
          <div className="flex items-end gap-3 mb-2 relative z-10">
            <h3 className="text-3xl font-semibold text-brand-dark dark:text-white">{formatCurrency(totalRevenue)}</h3>
            <span className="flex items-center text-green-500 text-sm font-medium mb-1"><ArrowUpRight size={16} /> +12.5%</span>
          </div>
        </div>
        <div className="glass-panel p-5 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-100 dark:bg-red-900/20 rounded-full opacity-50 blur-xl"></div>
          <p className="text-sm text-brand-text dark:text-white/60 mb-1">Total Expenses</p>
          <div className="flex items-end gap-3 mb-2 relative z-10">
            <h3 className="text-3xl font-semibold text-brand-dark dark:text-white">{formatCurrency(totalExpenses)}</h3>
            <span className="flex items-center text-red-500 text-sm font-medium mb-1"><ArrowUpRight size={16} /> +5.2%</span>
          </div>
        </div>
        <div className="glass-panel p-5 relative overflow-hidden bg-brand-dark dark:bg-brand-dark/40 text-white border-none">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/20 dark:bg-brand-dark/20 rounded-full opacity-50 blur-xl"></div>
          <p className="text-sm text-white/80 mb-1">Net Profit</p>
          <div className="flex items-end gap-3 mb-2 relative z-10">
            <h3 className="text-3xl font-semibold">{formatCurrency(netProfit)}</h3>
            <span className="flex items-center text-green-300 text-sm font-medium mb-1"><TrendingUp size={16} className="mr-1" /> +18.4%</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="glass-panel p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-medium text-brand-dark dark:text-white">Income vs Expenses (This Week)</h3>
            <select className="bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-xs px-2 py-1 rounded-lg text-brand-dark dark:text-white focus:outline-none">
              <option>This Week</option>
              <option>Last Week</option>
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={incomeColor} stopOpacity={0.3}/>
                    <stop offset="95%" stopColor={incomeColor} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? '#333' : '#eee'} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: isDark ? '#888' : '#666' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: isDark ? '#888' : '#666' }} tickFormatter={(val) => `₦${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: isDark ? '#1a1015' : '#fff', borderColor: isDark ? '#333' : '#f5d6d8', borderRadius: '12px' }}
                  formatter={(value) => [formatCurrency(value)]}
                />
                <Area type="monotone" dataKey="income" name="Income" stroke={incomeColor} fill="url(#colorIncome)" strokeWidth={2} activeDot={{ r: 6, fill: incomeColor }} />
                <Area type="monotone" dataKey="expense" name="Expense" stroke={expenseColor} fill={expenseFill} fillOpacity={0.3} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Transactions List */}
        <div className="glass-panel p-6 flex flex-col max-h-[350px]">
          <div className="flex justify-between items-center mb-6 flex-shrink-0">
            <h3 className="font-medium text-brand-dark dark:text-white">Recent Transactions</h3>
            <button className="text-sm text-brand-gold hover:text-brand-dark dark:hover:text-white transition">View All</button>
          </div>
          <div className="space-y-2 overflow-y-auto pr-2 flex-1">
            <AnimatePresence>
              {transactions.map((txn) => {
                const isIncome = txn.type === 'Income';
                return (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={txn.id} 
                    className="flex items-center justify-between p-3.5 rounded-xl hover:bg-brand-beige/50 dark:hover:bg-white/5 border border-transparent dark:border-white/5 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isIncome ? 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400' : 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400'}`}>
                        {isIncome ? <DollarSign size={18} /> : <CreditCard size={18} />}
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-brand-dark dark:text-white group-hover:text-brand-gold transition-colors">{txn.name}</h4>
                        <p className="text-[10px] text-brand-text dark:text-white/40">{txn.date}</p>
                      </div>
                    </div>
                    <span className={`font-semibold text-sm whitespace-nowrap ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-brand-dark dark:text-white'}`}>
                      {isIncome ? '+' : '-'}{formatCurrency(txn.amount)}
                    </span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {transactions.length === 0 && (
              <div className="text-center py-8 text-sm text-brand-text dark:text-white/40">No transactions recorded yet.</div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showModal && <NewTransactionModal onClose={() => setShowModal(false)} onSave={handleSaveTransaction} />}
      </AnimatePresence>
    </div>
  );
};

export default Financial;
