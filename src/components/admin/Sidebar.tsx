import React from 'react';
import { LayoutDashboard, Users, BarChart3, Settings, FileText } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'cms', icon: FileText, label: 'Contenidos CMS' },
    { id: 'voters', icon: Users, label: 'Voluntarios' },
    { id: 'reports', icon: BarChart3, label: 'Informes' },
    { id: 'settings', icon: Settings, label: 'Ajustes' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-white/5 p-6 hidden md:flex flex-col" id="admin-sidebar">
      <div className="mb-10 px-4">
        <p className="text-[10px] font-black text-campaign-red uppercase tracking-[0.2em] mb-1">Estrategia</p>
        <h4 className="text-white font-black text-lg tracking-tighter uppercase italic">VIRTUAL WAR ROOM</h4>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-4 rounded-sm text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === item.id 
                ? 'bg-campaign-blue text-white shadow-xl shadow-campaign-blue/20 translate-x-2' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={16} />
            {item.label}
          </button>
        ))}
      </nav>
      
      <div className="mt-auto">
        <div className="p-4 bg-white/5 rounded-sm border border-white/10">
          <div className="flex justify-between items-center mb-3">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Servidor</p>
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
          <p className="text-[10px] font-bold text-slate-500 leading-tight">
            Nodos Activos: 03 <br/>
            Seguridad: Encriptada
          </p>
        </div>
      </div>
    </aside>
  );
}
