import React from 'react';
import { Bell, LogOut } from 'lucide-react';

interface DashboardHeaderProps {
  onLogout: () => void;
}

export default function DashboardHeader({ onLogout }: DashboardHeaderProps) {
  return (
    <div className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-campaign-blue flex items-center justify-center rounded-sm">
          <span className="text-white font-black text-xs">P</span>
        </div>
        <h2 className="font-black text-blue-900 tracking-tighter uppercase italic">Panel de Control <span className="text-campaign-red">/ Súmate Talara</span></h2>
      </div>
      <div className="flex items-center gap-4">
         <button className="text-slate-400 hover:text-slate-900 relative">
           <Bell size={20} />
           <span className="absolute -top-1 -right-1 w-4 h-4 bg-campaign-red text-white text-[8px] font-black rounded-full flex items-center justify-center">3</span>
         </button>
         <div className="h-6 w-px bg-slate-200" />
         <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-slate-500 hover:text-campaign-red font-bold text-xs uppercase tracking-widest transition-colors"
          id="logout-btn"
         >
           <LogOut size={16} /> Salir
         </button>
      </div>
    </div>
  );
}
