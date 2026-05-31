import React, { useState } from 'react';
import { Users, Clock, Calendar, Star, MoreVertical, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Staff = () => {
  const [staffList] = useState([
    { id: 1, name: 'Dr. Sarah Alade', role: 'Lead Dermatologist', rating: 4.9, appointments: 42, status: 'On Duty', image: 'SA' },
    { id: 2, name: 'Nurse Emma Okafor', role: 'Aesthetician', rating: 4.8, appointments: 35, status: 'On Duty', image: 'EO' },
    { id: 3, name: 'Dr. Tunde Bakare', role: 'Plastic Surgeon', rating: 5.0, appointments: 12, status: 'Off Duty', image: 'TB' },
    { id: 4, name: 'Chika Nnamdi', role: 'Clinic Manager', rating: 4.7, appointments: 0, status: 'On Duty', image: 'CN' },
  ]);

  return (
    <div className="flex flex-col gap-6 pb-12">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-brand-dark">Staff Management</h2>
        <button className="bg-brand-dark text-white px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-brand-dark/90 transition shadow-sm">
          <Plus size={18} /> Add Staff Member
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="glass-panel p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-brand-nude/30 flex items-center justify-center text-brand-dark">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-brand-text mb-1">Total Staff</p>
            <h3 className="text-2xl font-semibold text-brand-dark">14</h3>
          </div>
        </div>
        <div className="glass-panel p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center text-green-500">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-brand-text mb-1">Present Today</p>
            <h3 className="text-2xl font-semibold text-brand-dark">11</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {staffList.map((staff, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={staff.id}
            className="glass-panel p-6 flex flex-col items-center text-center relative group"
          >
            <button className="absolute top-4 right-4 text-brand-text hover:text-brand-dark opacity-0 group-hover:opacity-100 transition">
              <MoreVertical size={18} />
            </button>
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-nude to-brand-blush mb-4 shadow-md flex items-center justify-center text-white text-2xl font-serif font-bold">
              {staff.image}
            </div>
            <h3 className="font-medium text-brand-dark text-lg mb-1">{staff.name}</h3>
            <p className="text-sm text-brand-text mb-3">{staff.role}</p>
            
            <div className="flex items-center gap-1 bg-brand-beige/50 px-3 py-1 rounded-full mb-4">
              <Star size={14} className="text-brand-gold fill-brand-gold" />
              <span className="text-sm font-medium text-brand-dark">{staff.rating}</span>
            </div>

            <div className="w-full flex justify-between items-center pt-4 border-t border-brand-nude/50">
              <div className="text-left">
                <p className="text-xs text-brand-text mb-0.5">This Week</p>
                <p className="text-sm font-medium text-brand-dark">{staff.appointments} appts</p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${staff.status === 'On Duty' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                {staff.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Staff;
