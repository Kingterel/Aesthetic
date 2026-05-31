import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState('admin');
  const [email, setEmail] = useState('admin@bareskin.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = React.useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const res = await login({ email, password, role });
      const userRole = res.user?.role || role;
      if (userRole?.toLowerCase() === 'client') {
        navigate('/portal');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F2] dark:bg-[#120d10] flex">
      {/* Left — Branding Panel */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="hidden lg:flex w-1/2 bg-gradient-to-br from-brand-blush via-brand-nude to-brand-gold/30 flex-col items-center justify-center p-16 relative overflow-hidden"
      >
        {/* Decorative blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-80 h-80 bg-white/20 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-brand-gold/20 rounded-full blur-3xl" />

        <div className="relative z-10 text-center">
          <div className="w-24 h-24 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center text-brand-dark font-serif font-bold text-4xl mx-auto mb-8 shadow-xl border border-white/60">
            B
          </div>
          <h1 className="text-4xl font-serif font-semibold text-brand-dark mb-3">The BareSkin Clinic</h1>
          <p className="text-brand-dark/70 text-lg mb-10">Premium Aesthetic Clinic Management</p>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3 justify-center max-w-sm">
            {['Client Management', 'Appointments', 'AI Skin Analysis', 'Financial Reports', 'CRM & Marketing'].map((f) => (
              <span key={f} className="bg-white/40 backdrop-blur-sm border border-white/60 text-brand-dark px-4 py-1.5 rounded-full text-sm shadow-sm">
                {f}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Right — Login Form */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 flex items-center justify-center p-8"
      >
        <div className="w-full max-w-md">
          {/* Logo (mobile) */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush flex items-center justify-center text-white font-serif font-bold text-xl">B</div>
            <span className="font-serif text-brand-dark dark:text-white text-2xl font-semibold">BareSkin Clinic</span>
          </div>

          <h2 className="text-3xl font-semibold text-brand-dark dark:text-white mb-2">Welcome back</h2>
          <p className="text-brand-text dark:text-white/50 text-sm mb-8">Sign in to your clinic dashboard</p>

          {/* Role Switcher */}
          <div className="flex gap-1 bg-brand-beige dark:bg-white/5 p-1 rounded-xl mb-8 border border-brand-nude/50 dark:border-white/10">
            {['admin', 'staff', 'client'].map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-all ${role === r ? 'bg-brand-dark text-white shadow-sm' : 'text-brand-text dark:text-white/50 hover:text-brand-dark dark:hover:text-white'}`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm border border-red-100 dark:border-red-900/30">
                {error}
              </div>
            )}
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-brand-dark dark:text-white/80 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-white/5 border border-brand-nude dark:border-white/10 focus:outline-none focus:border-brand-blush dark:focus:border-brand-blush text-sm text-brand-dark dark:text-white placeholder:text-brand-text/50"
                  placeholder="you@bareskin.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-brand-dark dark:text-white/80 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30" size={18} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white dark:bg-white/5 border border-brand-nude dark:border-white/10 focus:outline-none focus:border-brand-blush dark:focus:border-brand-blush text-sm text-brand-dark dark:text-white"
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-4 top-1/2 -translate-y-1/2 text-brand-text dark:text-white/30 hover:text-brand-dark dark:hover:text-white transition">
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button type="button" className="text-sm text-brand-gold hover:text-brand-dark dark:hover:text-white transition">
                Forgot password?
              </button>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-xl font-medium text-sm shadow-lg transition-all ${isLoading ? 'bg-brand-nude text-brand-text cursor-not-allowed' : 'bg-gradient-to-r from-brand-dark to-brand-blush text-white hover:shadow-brand-blush/30'}`}
            >
              {isLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </motion.button>
          </form>

          <p className="mt-8 text-center text-xs text-brand-text dark:text-white/30 flex items-center justify-center gap-1">
            <Sparkles size={12} className="text-brand-gold" />
            Secured with end-to-end encryption · BareSkin Clinic © 2026
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
