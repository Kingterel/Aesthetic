import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Heart, Clock, MoreHorizontal, ArrowRight, PackageOpen, AlertCircle, Plus, Calendar, UserPlus, Package } from 'lucide-react';

const salesData = [
  { name: 'Jan', revenue: 4000, product: 2400 },
  { name: 'Feb', revenue: 3000, product: 1398 },
  { name: 'Mar', revenue: 5000, product: 3800 },
  { name: 'Apr', revenue: 2780, product: 3908 },
  { name: 'May', revenue: 6890, product: 4800 },
  { name: 'Jun', revenue: 8390, product: 3800 },
];

const StatCard = ({ title, value, highlight, isAlert }) => (
  <div className="glass-panel p-4 flex flex-col justify-center items-center flex-1">
    <span className="text-sm text-brand-text mb-1">{title}</span>
    <span className={`text-2xl font-semibold ${isAlert ? 'text-red-500' : highlight ? 'text-brand-gold' : 'text-brand-dark'}`}>
      {value}
    </span>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col gap-6 pb-12">
      {/* Top Stats Row */}
      <div className="flex gap-4 w-full">
        <StatCard title="Today's Appointments" value="12" highlight />
        <StatCard title="New Clients" value="5" highlight />
        <StatCard title="Revenue This Month" value="₦1,250,000" highlight />
        <StatCard title="Low Stock Alerts" value="3" isAlert />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Upcoming Appointments & Before/After */}
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-medium text-brand-dark">Upcoming Appointments</h3>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden bg-brand-beige/50 p-6 flex flex-col items-center">
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-brand-blush/20 flex items-center justify-center text-brand-dark">
                  EO
                </div>
                <div>
                  <h4 className="font-medium text-brand-dark">Esther Ogwu</h4>
                  <p className="text-xs text-brand-text">Acne Treatment Progression</p>
                </div>
              </div>

              {/* Before / After Images */}
              <div className="flex items-center gap-4 w-full max-w-xl mx-auto">
                <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1512496015851-a1fbcf69b0fa?w=400&q=80" alt="Before" className="w-full h-48 object-cover" />
                  <div className="absolute bottom-2 left-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-brand-dark">
                    Before
                  </div>
                </div>
                <div className="w-8 flex items-center justify-center text-brand-gold">
                  <ArrowRight size={24} />
                </div>
                <div className="flex-1 relative rounded-xl overflow-hidden shadow-sm">
                  <img src="https://images.unsplash.com/photo-1542038383-7c8702b8dce4?w=400&q=80" alt="After" className="w-full h-48 object-cover" />
                  <div className="absolute bottom-2 right-2 bg-brand-nude/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-brand-dark">
                    After
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="w-full max-w-xl mt-8 flex justify-between items-center px-4 relative">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-brand-blush/30 -z-10"></div>
                {['Week 1', 'Week 2', 'Week 4', 'Week 6', 'Week 8'].map((week, idx) => (
                  <div key={week} className="flex flex-col items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${idx === 4 ? 'bg-brand-dark ring-4 ring-brand-blush/30' : 'bg-brand-blush'}`}></div>
                    <span className="text-[10px] text-brand-text">{week}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row - Left Col */}
          <div className="grid grid-cols-2 gap-6">
            {/* Inventory Status */}
            <div className="glass-panel p-5">
              <h3 className="font-medium text-brand-dark mb-4 text-sm">Inventory Status</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-xl bg-red-50/50 border border-red-100">
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle size={16} />
                    <span>Low Stock Items</span>
                  </div>
                  <span className="bg-red-200 text-red-700 text-xs px-2 py-0.5 rounded-full">1</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-orange-50/50 border border-orange-100">
                  <div className="flex items-center gap-2 text-orange-600 text-sm">
                    <PackageOpen size={16} />
                    <span>Expiring Soon</span>
                  </div>
                  <span className="bg-orange-200 text-orange-700 text-xs px-2 py-0.5 rounded-full">2</span>
                </div>
              </div>
            </div>

            {/* Follow-up Reminders */}
            <div className="glass-panel p-5">
              <h3 className="font-medium text-brand-dark mb-4 text-sm">Follow-Up Reminders</h3>
              <div className="space-y-2">
                {['Call Sarah A.', 'Treatment Follow-Up', 'Send Promo Offer to Inactive Clients'].map((text, i) => (
                  <div key={i} className="flex justify-between items-center p-2.5 rounded-xl hover:bg-brand-beige/50 text-sm text-brand-text cursor-pointer transition-colors">
                    <div className="flex items-center gap-2">
                      <Heart size={14} className={i === 2 ? "text-brand-dark" : "text-brand-blush"} />
                      <span className={i === 2 ? "font-medium" : ""}>{text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div className="space-y-6">
          
          {/* Quick Actions */}
          <div className="glass-panel p-6">
            <h3 className="font-medium text-brand-dark mb-4 text-sm">Quick Actions</h3>
            <div className="space-y-3">
              <button onClick={() => navigate('/appointments')} className="w-full py-3 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition-all shadow-sm">New Appointment</button>
              <button onClick={() => navigate('/clients')} className="w-full py-3 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition-all shadow-sm">Add New Client</button>
              <button onClick={() => navigate('/record-treatment')} className="w-full py-3 rounded-xl bg-brand-dark text-white text-sm font-medium hover:bg-brand-dark/90 transition-all shadow-sm">Record Treatment</button>
            </div>
          </div>

          {/* Sales Overview */}
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-medium text-brand-dark text-sm">Sales Overview</h3>
              <span className="text-xs text-brand-text bg-brand-beige px-2 py-1 rounded-md">This Month</span>
            </div>
            
            <div className="flex items-center gap-4 mb-4 text-xs">
              <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-brand-dark"></span>Revenue</div>
              <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-brand-nude"></span>Product Sales</div>
            </div>

            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                  <XAxis dataKey="name" hide />
                  <YAxis hide />
                  <Tooltip />
                  <Area type="monotone" dataKey="revenue" stroke="#C4848A" fill="#E8B4B8" fillOpacity={0.3} strokeWidth={2} />
                  <Area type="monotone" dataKey="product" stroke="#F5D6D8" fill="#F5D6D8" fillOpacity={0.2} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Services */}
          <div className="glass-panel p-6">
            <h3 className="font-medium text-brand-dark mb-4 text-sm">Top Services</h3>
            <div className="space-y-4">
              {[
                { name: 'Microneedling', percent: '30%', color: 'bg-brand-dark text-white' },
                { name: 'Chemical Peel', percent: '25%', color: 'bg-brand-dark/80 text-white' },
                { name: 'Acne Treatments', percent: '20%', color: 'bg-brand-dark/60 text-white' },
              ].map((service) => (
                <div key={service.name} className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm text-brand-text">
                    <Heart size={14} className="text-brand-blush" />
                    {service.name}
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-md ${service.color}`}>{service.percent}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Dashboard;
