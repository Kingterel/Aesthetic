import React, { useState, useEffect } from 'react';
import { Package, Search, Plus, AlertCircle, TrendingUp, X, Edit3, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../api/axios';
import { useToast } from '../context/ToastContext';

const MOCK_PRODUCTS = [
  { id: '1', name: 'Hyaluronic Acid Serum', category: 'Serums', stock: 45, price: '₦25,000', costPrice: 12000, expiryDate: '2027-01-01' },
  { id: '2', name: 'Salicylic Acid Cleanser', category: 'Cleansers', stock: 12, price: '₦15,000', costPrice: 6000, expiryDate: '2026-09-15' },
  { id: '3', name: 'Vitamin C 20% Elixir', category: 'Serums', stock: 3, price: '₦35,000', costPrice: 18000, expiryDate: '2026-07-20' },
  { id: '4', name: 'SPF 50+ Sunscreen', category: 'Protection', stock: 150, price: '₦18,000', costPrice: 7500, expiryDate: '2027-05-01' },
  { id: '5', name: 'Retinol Night Cream', category: 'Creams', stock: 28, price: '₦42,000', costPrice: 20000, expiryDate: '2027-02-14' },
  { id: '6', name: 'Niacinamide 10% Toner', category: 'Toners', stock: 7, price: '₦22,000', costPrice: 9500, expiryDate: '2026-08-10' },
];

const getStatus = (stock) => stock <= 5 ? 'Critical' : stock <= 15 ? 'Low Stock' : 'In Stock';

const STATUS_STYLE = {
  'In Stock': 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/30',
  'Low Stock': 'bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400',
  'Critical': 'bg-red-100 text-red-700 border-red-200 dark:bg-red-900/20 dark:text-red-400',
};

const ProductModal = ({ product, onClose, onSave }) => {
  const [form, setForm] = useState(product || { name: '', category: '', stock: '', price: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">{product?.id ? 'Edit Product' : 'Add Product'}</h3>
          <button onClick={onClose}><X size={20} className="text-brand-text hover:text-brand-dark transition" /></button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Product Name', key: 'name', col: 2, placeholder: 'e.g. Vitamin C Serum' },
            { label: 'Category', key: 'category', col: 1, placeholder: 'e.g. Serums' },
            { label: 'Stock Quantity', key: 'stock', col: 1, placeholder: '0', type: 'number' },
            { label: 'Retail Price', key: 'price', col: 1, placeholder: '₦25,000' },
          ].map(f => (
            <div key={f.key} className={`col-span-${f.col}`}>
              <label className="block text-xs font-medium text-brand-text dark:text-white/50 mb-1.5">{f.label}</label>
              <input type={f.type || 'text'} placeholder={f.placeholder} value={form[f.key] || ''}
                onChange={e => set(f.key, e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" />
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude text-brand-text text-sm hover:bg-brand-beige transition">Cancel</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">Save</button>
        </div>
      </motion.div>
    </div>
  );
};

const Inventory = () => {
  const toast = useToast();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        await api.get('/products');
        setProducts(MOCK_PRODUCTS);
      } catch {
        setProducts(MOCK_PRODUCTS);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleSave = async (form) => {
    if (form.id) {
      setProducts(prev => prev.map(p => p.id === form.id ? { ...p, ...form, stock: Number(form.stock) } : p));
      toast({ type: 'success', message: 'Product updated!' });
    } else {
      setProducts(prev => [{ ...form, id: Date.now().toString(), stock: Number(form.stock) }, ...prev]);
      toast({ type: 'success', message: 'Product added to inventory!' });
    }
    setModal(null);
  };

  const handleDelete = (id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
    toast({ type: 'success', message: 'Product removed.' });
  };

  const filtered = products.filter(p => p.name?.toLowerCase().includes(search.toLowerCase()) || p.category?.toLowerCase().includes(search.toLowerCase()));
  const lowStock = products.filter(p => getStatus(p.stock) !== 'In Stock').length;
  const totalValue = products.reduce((sum, p) => sum + (parseInt(p.price?.replace(/[₦,]/g, '')) || 0) * (p.stock || 0), 0);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark dark:text-white">Inventory Management</h2>
          <p className="text-sm text-brand-text dark:text-white/40 mt-0.5">{products.length} products tracked</p>
        </div>
        <button onClick={() => setModal('add')} className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
          <Plus size={18} /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { label: 'Total Products', value: products.length, icon: Package, iconBg: 'bg-brand-beige dark:bg-white/5', iconColor: 'text-brand-dark dark:text-white' },
          { label: 'Low / Critical Stock', value: lowStock, icon: AlertCircle, iconBg: 'bg-red-50 dark:bg-red-900/20', iconColor: 'text-red-500' },
          { label: 'Inventory Value', value: `₦${(totalValue / 1000000).toFixed(1)}M`, icon: TrendingUp, iconBg: 'bg-green-50 dark:bg-green-900/20', iconColor: 'text-green-500' },
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-panel p-5 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.iconBg}`}>
              <stat.icon size={22} className={stat.iconColor} />
            </div>
            <div>
              <p className="text-sm text-brand-text dark:text-white/40 mb-0.5">{stat.label}</p>
              <h3 className="text-2xl font-semibold text-brand-dark dark:text-white">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="glass-panel p-6">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" size={16} />
            <input type="text" placeholder="Search products or category..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude dark:border-white/10 focus:outline-none focus:border-brand-blush text-sm dark:text-white" />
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
                  <th className="pb-3 font-medium pl-2">Product</th>
                  <th className="pb-3 font-medium">Category</th>
                  <th className="pb-3 font-medium">Stock</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Price</th>
                  <th className="pb-3 font-medium pr-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product, i) => {
                  const status = getStatus(product.stock);
                  return (
                    <motion.tr initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                      key={product.id} className="border-b border-brand-nude/30 dark:border-white/5 hover:bg-brand-beige/30 dark:hover:bg-white/5 transition-colors group">
                      <td className="py-4 text-sm font-medium text-brand-dark dark:text-white pl-2">{product.name}</td>
                      <td className="py-4 text-sm text-brand-text dark:text-white/50">
                        <span className="bg-brand-beige dark:bg-white/5 px-2.5 py-1 rounded-md">{product.category}</span>
                      </td>
                      <td className="py-4 text-sm font-medium text-brand-dark dark:text-white">{product.stock} units</td>
                      <td className="py-4">
                        <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${STATUS_STYLE[status]}`}>{status}</span>
                      </td>
                      <td className="py-4 text-sm text-brand-text dark:text-white/60">{product.price}</td>
                      <td className="py-4 pr-2">
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition">
                          <button onClick={() => setModal(product)} className="p-1.5 rounded-lg hover:bg-brand-beige dark:hover:bg-white/10 text-brand-text dark:text-white/50 transition"><Edit3 size={14} /></button>
                          <button onClick={() => handleDelete(product.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-brand-text hover:text-red-500 transition"><Trash2 size={14} /></button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <AnimatePresence>
        {modal && <ProductModal product={modal === 'add' ? null : modal} onClose={() => setModal(null)} onSave={handleSave} />}
      </AnimatePresence>
    </div>
  );
};

export default Inventory;
