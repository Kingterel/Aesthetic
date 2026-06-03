import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import Clients from './pages/Clients';
import BeforeAfter from './pages/BeforeAfter';
import Inventory from './pages/Inventory';
import CRM from './pages/CRM';
import Shop from './pages/Shop';
import RecordTreatment from './pages/RecordTreatment';
import Financial from './pages/Financial';
import Staff from './pages/Staff';
import Reports from './pages/Reports';
import AISkinAnalysis from './pages/AISkinAnalysis';
import ClientPortal from './pages/ClientPortal';
import Settings from './pages/Settings';
import Messages from './pages/Messages';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = React.useContext(AuthContext);
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-brand-beige dark:bg-[#120d10]">
      <div className="w-10 h-10 rounded-full border-4 border-brand-blush border-t-transparent animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const IndexRedirect = () => {
  const { user } = React.useContext(AuthContext);
  if (user?.role?.toLowerCase() === 'client') return <Navigate to="/portal" replace />;
  return <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <BrowserRouter>
            <Routes>
              {/* Public */}
              <Route path="/login" element={<Login />} />

              {/* Protected (wrapped in layout) */}
              <Route path="/" element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                <Route index element={<IndexRedirect />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="appointments" element={<Appointments />} />
                <Route path="clients" element={<Clients />} />
                <Route path="before-after" element={<BeforeAfter />} />
                <Route path="inventory" element={<Inventory />} />
                <Route path="crm" element={<CRM />} />
                <Route path="shop" element={<Shop />} />
                  <Route path="record-treatment" element={<RecordTreatment />} />
                <Route path="financial" element={<Financial />} />
                <Route path="staff" element={<Staff />} />
                <Route path="reports" element={<Reports />} />
                <Route path="ai-skin" element={<AISkinAnalysis />} />
                <Route path="portal" element={<ClientPortal />} />
                <Route path="settings" element={<Settings />} />
                <Route path="messages" element={<Messages />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
