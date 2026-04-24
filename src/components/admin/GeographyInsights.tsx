import React from 'react';
import { Target, TrendingUp } from 'lucide-react';

const sectors = [
  { name: 'Talara Alta', support: 65, goal: 80, trend: 'up' },
  { name: 'Cono Sur', support: 42, goal: 60, trend: 'up' },
  { name: 'Cercado', support: 58, goal: 75, trend: 'stable' },
  { name: 'San Pedro', support: 35, goal: 50, trend: 'down' },
  { name: 'Negritos', support: 72, goal: 85, trend: 'up' },
];

export default function GeographyInsights() {
  return (
    <div className="bg-white p-6 border border-slate-200 rounded-sm">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h4 className="font-black text-xs uppercase tracking-widest text-slate-500">Intención de Voto por Sectores</h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">Simulación basada en encuestas internas</p>
        </div>
        <Target className="text-slate-300" size={20} />
      </div>

      <div className="space-y-6">
        {sectors.map((sector, i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Sector</span>
                <h5 className="font-black text-slate-900 text-sm tracking-tight uppercase italic">{sector.name}</h5>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Progreso</span>
                <div className="flex items-center gap-1">
                  <span className="text-sm font-black text-blue-900 italic">{sector.support}%</span>
                  <span className="text-[10px] font-bold text-slate-300">/ {sector.goal}%</span>
                </div>
              </div>
            </div>
            
            <div className="w-full h-2 bg-slate-50 rounded-full overflow-hidden flex relative">
               <div 
                 className="h-full bg-campaign-blue rounded-full transition-all duration-1000 ease-out" 
                 style={{ width: `${sector.support}%` }} 
               />
               <div 
                 className="absolute top-0 right-0 h-full w-px bg-campaign-red/50 z-10" 
                 style={{ right: `${100 - sector.goal}%` }}
               />
            </div>
            
            <div className="flex justify-between items-center">
               <div className="flex items-center gap-1">
                 <TrendingUp size={10} className={sector.trend === 'up' ? 'text-green-500' : sector.trend === 'down' ? 'text-red-500' : 'text-slate-400'} />
                 <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Tendencia: {sector.trend}</span>
               </div>
               <span className="text-[8px] font-black uppercase tracking-widest text-campaign-red">Objetivo: +{sector.goal - sector.support}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
