import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Lun', reach: 4000, interactions: 2400 },
  { name: 'Mar', reach: 3000, interactions: 1398 },
  { name: 'Mie', reach: 2000, interactions: 9800 },
  { name: 'Jue', reach: 2780, interactions: 3908 },
  { name: 'Vie', reach: 1890, interactions: 4800 },
  { name: 'Sab', reach: 2390, interactions: 3800 },
  { name: 'Dom', reach: 3490, interactions: 4300 },
];

export default function DigitalStats() {
  return (
    <div className="bg-white p-6 border border-slate-200 rounded-sm">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h4 className="font-black text-xs uppercase tracking-widest text-slate-500">Métricas de Redes Sociales</h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">Últimos 7 días - Facebook</p>
        </div>
        <div className="flex gap-2">
           <div className="flex items-center gap-1">
             <div className="w-2 h-2 bg-blue-500 rounded-full" />
             <span className="text-[10px] font-bold text-slate-500 uppercase">Alcance</span>
           </div>
           <div className="flex items-center gap-1">
             <div className="w-2 h-2 bg-red-500 rounded-full" />
             <span className="text-[10px] font-bold text-slate-500 uppercase">Interacción</span>
           </div>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorInter" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                borderRadius: '4px',
                fontSize: '12px'
              }}
            />
            <Area 
              type="monotone" 
              dataKey="reach" 
              stroke="#3b82f6" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorReach)" 
            />
            <Area 
              type="monotone" 
              dataKey="interactions" 
              stroke="#ef4444" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorInter)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
