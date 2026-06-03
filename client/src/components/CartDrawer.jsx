import React from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CartDrawer = ({ cartItems, setCartItems, cartCount, setCartOpen, setCheckoutOpen }) => {
  const handleRemove = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/40 backdrop-blur-sm p-4">
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        className="bg-white dark:bg-[#1a1015] w-full max-w-md h-full p-6 rounded-l-3xl shadow-xl flex flex-col"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">Your Cart ({cartCount})</h3>
          <button onClick={() => setCartOpen(false)} className="text-brand-dark hover:text-brand-black dark:text-white dark:hover:text-white">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-center text-brand-text">Your cart is empty.</p>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex items-center justify-between bg-gray-100 dark:bg-gray-800 p-3 rounded-lg">
                <div className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded" />
                  <div>
                    <p className="text-sm font-medium text-brand-dark dark:text-white">{item.name}</p>
                    <p className="text-xs text-brand-text dark:text-gray-300">{item.price}</p>
                  </div>
                </div>
                <button onClick={() => handleRemove(item.id)} className="text-red-500 hover:text-red-600">
                  <Trash2 size={20} />
                </button>
              </div>
            ))
          )}
        </div>
        {cartItems.length > 0 && (
          <button
            onClick={() => { setCheckoutOpen(true); setCartOpen(false); }}
            className="mt-4 w-full py-2.5 bg-brand-dark text-white rounded-xl hover:bg-brand-dark/90 transition"
          >
            Proceed to Checkout
          </button>
        )}
      </motion.div>
    </div>
  );
};

export default CartDrawer;
