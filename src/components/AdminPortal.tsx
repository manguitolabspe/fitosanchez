import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock } from 'lucide-react';

// Specialized Admin Components
import AdminLogin from './admin/AdminLogin';
import Sidebar from './admin/Sidebar';
import DashboardHeader from './admin/DashboardHeader';
import StatCard from './admin/StatCard';
import VolunteersTable from './admin/VolunteersTable';
import DigitalStats from './admin/DigitalStats';
import CampaignCalendar from './admin/CampaignCalendar';
import GeographyInsights from './admin/GeographyInsights';
import VolunteersManager from './admin/VolunteersManager';
import ReportsManager from './admin/ReportsManager';
import ContentManager from './admin/ContentManager';
import { Users, LayoutDashboard, FileText, Settings } from 'lucide-react';

const mockStats = [
  { label: 'Voluntarios Totales', value: '452', icon: Users, color: 'text-blue-600', trend: '+14%' },
  { label: 'Alcance Digital', value: '125K', icon: LayoutDashboard, color: 'text-red-600', trend: '+8%' },
  { label: 'Leads Recibidos', value: '89', icon: FileText, color: 'text-green-600', trend: '+22%' },
];

interface AdminPortalProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function AdminPortal({ isOpen, setIsOpen }: AdminPortalProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Credentials requested by user: admin / 123456
    if (email === 'admin' && password === '123456') {
      setIsLoggedIn(true);
    } else {
      alert('Credenciales incorrectas (Demo: admin / 123456)');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsOpen(false);
    setEmail('');
    setPassword('');
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className={`fixed inset-0 z-[100] ${isLoggedIn ? 'bg-slate-50' : 'bg-slate-900/60 backdrop-blur-sm p-4 flex items-center justify-center'}`}>
            {!isLoggedIn && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="absolute inset-0"
              />
            )}
            
            <motion.div
              initial={isLoggedIn ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={isLoggedIn ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 20 }}
              className={`relative bg-white shadow-2xl overflow-hidden flex flex-col ${
                isLoggedIn ? 'w-full h-full' : 'w-full max-w-5xl rounded-sm min-h-[600px]'
              }`}
            >
              {!isLoggedIn ? (
                <AdminLogin 
                  onClose={() => setIsOpen(false)}
                  onLogin={handleLogin}
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                />
              ) : (
                <div className="flex flex-col h-full bg-slate-50 flex-1">
                  <DashboardHeader onLogout={handleLogout} />
                  
                  <div className="flex flex-1 overflow-hidden">
                    <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
                    
                    <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12">
                       <header className="mb-10">
                         <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">Centro de Mando Electoral</h3>
                         <p className="text-slate-500 font-medium font-display uppercase tracking-widest text-[10px] mt-1 border-l-4 border-campaign-red pl-3">Talara, Piura - Gestión de Campaña 2026</p>
                       </header>

                       {activeTab === 'dashboard' && (
                         <div className="space-y-6">
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                             {mockStats.map((stat, i) => (
                               <StatCard 
                                 key={i} 
                                 label={stat.label}
                                 value={stat.value}
                                 icon={stat.icon}
                                 color={stat.color}
                                 trend={stat.trend}
                               />
                             ))}
                           </div>

                           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                              {/* Main Analytics Area */}
                              <div className="lg:col-span-8 space-y-6">
                                <DigitalStats />
                                <VolunteersTable />
                              </div>

                              {/* Sidebar Content */}
                              <div className="lg:col-span-4 space-y-6">
                                <CampaignCalendar />
                                <GeographyInsights />
                              </div>
                           </div>
                         </div>
                       )}

                       {activeTab === 'cms' && <ContentManager />}
                       {activeTab === 'voters' && <VolunteersManager />}
                       {activeTab === 'reports' && <ReportsManager />}

                       {activeTab === 'settings' && (
                         <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-300 mb-4">
                              <LayoutDashboard size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-slate-900 uppercase tracking-tighter">Módulo de Configuración</h4>
                            <p className="text-slate-500 text-sm max-w-xs mt-2">Personalice las variables de su campaña y accesos de seguridad.</p>
                         </div>
                       )}
                    </main>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
