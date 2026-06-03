import React, { useState } from 'react';
import { ShoppingBag, Search, Filter, Star, Plus, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { motion } from 'framer-motion';
import CartDrawer from '../components/CartDrawer';
import CheckoutModal from '../components/CheckoutModal';

const Shop = () => {
  const [cartCount, setCartCount] = useState(0);
  const [category, setCategory] = useState('All Products');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewListing, setShowNewListing] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [products, setProducts] = useState([
    { id: 1, name: 'BareSkin Peptide Moisturizer', price: '₦28,000', rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', category: 'Moisturizers' },
    { id: 2, name: 'Vitamin C Brightening Serum', price: '₦35,000', rating: 4.9, reviews: 89, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80', category: 'Serums' },
    { id: 3, name: 'Gentle Foaming Cleanser', price: '₦15,000', rating: 4.7, reviews: 210, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80', category: 'Cleansers' },
    { id: 4, name: 'SPF 50+ Invisible Shield', price: '₦18,500', rating: 4.9, reviews: 342, image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400&q=80', category: 'Sun Care' },
    { id: 5, name: 'Rosewater Hydrating Mist', price: '₦12,000', rating: 4.6, reviews: 76, image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=400&q=80', category: 'Toners' },
    { id: 6, name: 'Overnight Retinol Oil', price: '₦42,000', rating: 4.9, reviews: 156, image: 'https://images.unsplash.com/photo-1615397323754-07d0d0bb9921?w=400&q=80', category: 'Treatments' },
  ]);
  const filteredProducts = products.filter(p => (category === 'All Products' || p.category === category) && p.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const toast = useToast();
  const NewListingModal = ({ onClose }) => {
  const [form, setForm] = useState({
    name: '',
    price: '',
    rating: '',
    reviews: '',
    image: '',
    category: '',
  });

  const handleSubmit = () => {
    const newProduct = {
      id: Date.now(),
      name: form.name,
      price: form.price,
      rating: parseFloat(form.rating) || 0,
      reviews: parseInt(form.reviews, 10) || 0,
      image: form.image,
      category: form.category,
    };
    setProducts(prev => [...prev, newProduct]);
    toast({ type: 'success', message: `${form.name} added to shop!` });
    setForm({ name: '', price: '', rating: '', reviews: '', image: '', category: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">New Product Listing</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition"><X size={20} /></button>
        </div>
        <div className="space-y-4 mb-6">
          <input className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" placeholder="Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          <input className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" placeholder="Price" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
          <input className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" placeholder="Rating" value={form.rating} onChange={e => setForm(f => ({ ...f, rating: e.target.value }))} />
          <input className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" placeholder="Reviews" value={form.reviews} onChange={e => setForm(f => ({ ...f, reviews: e.target.value }))} />
          <input className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" placeholder="Image URL" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} />
          <input className="w-full px-4 py-2.5 rounded-xl bg-brand-beige/50 dark:bg-white/5 border border-brand-nude/50 dark:border-white/10 text-sm text-brand-dark dark:text-white focus:outline-none focus:border-brand-blush transition" placeholder="Category" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} />
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude dark:border-white/20 text-brand-text dark:text-white/70 text-sm hover:bg-brand-beige dark:hover:bg-white/5 transition">Cancel</button>
          <button onClick={handleSubmit} disabled={!form.name || !form.price || !form.image} className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">Add Product</button>
        </div>
      </motion.div>
    </div>
  );
  };

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark">Online Store</h2>
          <p className="text-sm text-brand-text mt-1">Manage e-commerce products and client purchases</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setCartOpen(true)} className="relative bg-white border border-brand-nude p-2.5 rounded-xl text-brand-dark hover:bg-brand-beige/50 transition shadow-sm">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-dark text-white rounded-full text-[10px] flex items-center justify-center font-bold">
              {cartCount}
            </span>
          </button>
          <button onClick={() => setShowNewListing(true)} className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
            <Plus size={18} /> New Listing
          </button>
        </div>
      </div>
      {showNewListing && <NewListingModal onClose={() => setShowNewListing(false)} />}

      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-2">
          {['All Products', 'Serums', 'Moisturizers', 'Cleansers', 'Sun Care'].map((cat, i) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${category === cat ? 'bg-brand-dark text-white' : 'bg-white border border-brand-nude text-brand-text hover:bg-brand-beige'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text" size={16} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-brand-nude focus:outline-none focus:border-brand-blush text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product, i) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={product.id}
            className="glass-panel overflow-hidden group hover:shadow-md transition-shadow"
          >
            <div className="relative h-48 bg-white/50 w-full overflow-hidden">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-medium text-brand-dark shadow-sm">
                {product.category}
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-medium text-brand-dark text-sm truncate mb-1">{product.name}</h3>
              <div className="flex items-center gap-1 mb-3">
                <Star size={12} className="text-brand-gold fill-brand-gold" />
                <span className="text-xs font-medium text-brand-dark">{product.rating}</span>
                <span className="text-[10px] text-brand-text">({product.reviews})</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-semibold text-brand-dark">{product.price}</span>
                <button
                  className="w-8 h-8 rounded-full bg-brand-blush/20 text-brand-dark flex items-center justify-center hover:bg-brand-blush hover:text-white transition-colors"
                  onClick={() => { setCartItems(prev => [...prev, product]); setCartCount(prev => prev + 1); toast({ type: 'success', message: `${product.name} added to cart!` }); }}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      {/* Cart Drawer */}
      {isCartOpen && (
        <CartDrawer
          cartItems={cartItems}
          setCartItems={setCartItems}
          cartCount={cartCount}
          setCartOpen={setCartOpen}
          setCheckoutOpen={setCheckoutOpen}
        />
      )}
      {/* Checkout Modal */}
      {isCheckoutOpen && (
        <CheckoutModal cartItems={cartItems} onClose={() => setCheckoutOpen(false)} />
      )}
    </div>
  );
};

export default Shop;
