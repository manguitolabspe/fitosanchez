import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  icon: any;
  color: string;
  trend?: string;
  key?: React.Key;
}

export default function StatCard({ label, value, icon: Icon, color, trend }: StatCardProps) {
  return (
    <div className="bg-white p-6 border-b-[6px] border-campaign-blue shadow-lg group hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="flex justify-between items-start mb-6">
        <div className={`${color} bg-slate-50 p-3 rounded-sm group-hover:bg-campaign-blue group-hover:text-white transition-all`}>
          <Icon size={28} />
        </div>
        <div className="text-right">
           <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest block">KPI Campaña</span>
           <div className="w-8 h-1 bg-campaign-red ml-auto mt-1" />
        </div>
      </div>
      <p className="text-5xl font-black text-blue-900 tracking-tighter italic uppercase leading-none">{value}</p>
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-3 border-t border-slate-100 pt-3 flex items-center justify-between">
        {label}
        {trend && <span className="text-green-500 bg-green-50 px-1.5 py-0.5 rounded-sm">▲ {trend}</span>}
      </p>
    </div>
  );
}
