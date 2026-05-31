import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { motion } from 'framer-motion';

const MainLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#FAF6F2] dark:bg-[#120d10]">
      <Sidebar />
      
      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Background decorative blobs */}
        <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-brand-nude dark:bg-brand-blush/5 opacity-30 blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-brand-blush dark:bg-brand-gold/5 opacity-20 blur-[120px]" />
        </div>

        <Topbar />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-7xl mx-auto"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
