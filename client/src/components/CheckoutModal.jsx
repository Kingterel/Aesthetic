import React from 'react';
import { X, CreditCard } from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const CheckoutModal = ({ cartItems, onClose }) => {
  const toast = useToast();

  const total = cartItems.reduce((sum, item) => {
    // Assuming price string like '₦28,000', extract number
    const num = Number(item.price.replace(/[^0-9.-]+/g, ''));
    return sum + (isNaN(num) ? 0 : num);
  }, 0);

  const handleConfirm = () => {
    toast({ type: 'success', message: 'Purchase successful! Thank you.' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-[#1a1015] rounded-3xl shadow-2xl w-full max-w-md p-8"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-brand-dark dark:text-white">Checkout</h3>
          <button onClick={onClose} className="text-brand-text hover:text-brand-dark dark:hover:text-white transition">
            <X size={20} />
          </button>
        </div>
        <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
          {cartItems.length === 0 ? (
            <p className="text-center text-brand-text">Your cart is empty.</p>
          ) : (
            cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center border-b pb-2">
                <span className="text-sm text-brand-dark dark:text-white">{item.name}</span>
                <span className="font-medium text-brand-dark dark:text-white">{item.price}</span>
              </div>
            ))
          )}
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-lg font-medium text-brand-dark dark:text-white">Total</span>
          <span className="text-lg font-semibold text-brand-dark dark:text-white">₦{total.toLocaleString()}</span>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-brand-nude dark:border-white/20 text-brand-text dark:text-white/70 text-sm hover:bg-brand-beige dark:hover:bg-white/5 transition">
            Cancel
          </button>
          <button onClick={handleConfirm} className="flex-1 py-2.5 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition shadow-sm">
            <div className="flex items-center justify-center gap-2">
              <CreditCard size={16} /> Confirm Purchase
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default CheckoutModal;
