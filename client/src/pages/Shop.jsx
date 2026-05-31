import React, { useState } from 'react';
import { ShoppingBag, Search, Filter, Star, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Shop = () => {
  const [products] = useState([
    { id: 1, name: 'BareSkin Peptide Moisturizer', price: '₦28,000', rating: 4.8, reviews: 124, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80', category: 'Moisturizers' },
    { id: 2, name: 'Vitamin C Brightening Serum', price: '₦35,000', rating: 4.9, reviews: 89, image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&q=80', category: 'Serums' },
    { id: 3, name: 'Gentle Foaming Cleanser', price: '₦15,000', rating: 4.7, reviews: 210, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80', category: 'Cleansers' },
    { id: 4, name: 'SPF 50+ Invisible Shield', price: '₦18,500', rating: 4.9, reviews: 342, image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400&q=80', category: 'Sun Care' },
    { id: 5, name: 'Rosewater Hydrating Mist', price: '₦12,000', rating: 4.6, reviews: 76, image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=400&q=80', category: 'Toners' },
    { id: 6, name: 'Overnight Retinol Oil', price: '₦42,000', rating: 4.9, reviews: 156, image: 'https://images.unsplash.com/photo-1615397323754-07d0d0bb9921?w=400&q=80', category: 'Treatments' },
  ]);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-brand-dark">Online Store</h2>
          <p className="text-sm text-brand-text mt-1">Manage e-commerce products and client purchases</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative bg-white border border-brand-nude p-2.5 rounded-xl text-brand-dark hover:bg-brand-beige/50 transition shadow-sm">
            <ShoppingBag size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-dark text-white rounded-full text-[10px] flex items-center justify-center font-bold">
              3
            </span>
          </button>
          <button className="bg-brand-dark text-white px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
            <Plus size={18} /> New Listing
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center mb-2">
        <div className="flex gap-2">
          {['All Products', 'Serums', 'Moisturizers', 'Cleansers', 'Sun Care'].map((cat, i) => (
            <button key={cat} className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${i === 0 ? 'bg-brand-dark text-white' : 'bg-white border border-brand-nude text-brand-text hover:bg-brand-beige'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-text" size={16} />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-9 pr-4 py-2 rounded-full bg-white border border-brand-nude focus:outline-none focus:border-brand-blush text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product, i) => (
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
                <button className="w-8 h-8 rounded-full bg-brand-blush/20 text-brand-dark flex items-center justify-center hover:bg-brand-blush hover:text-white transition-colors">
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Shop;
