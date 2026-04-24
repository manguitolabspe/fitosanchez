import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { FileText, Download, Filter } from 'lucide-react';

const supportByDistrict = [
  { name: 'Talara Alta', support: 65, voters: 12000 },
  { name: 'Cono Sur', support: 42, voters: 15000 },
  { name: 'Negritos', support: 72, voters: 8000 },
  { name: 'Cercado', support: 58, voters: 10000 },
  { name: 'San Pedro', support: 35, voters: 5000 },
];

const demographicData = [
  { name: '18-25', value: 25 },
  { name: '26-40', value: 35 },
  { name: '41-60', value: 28 },
  { name: '60+', value: 12 },
];

const COLORS = ['#1e3a8a', '#dc2626', '#10b981', '#f59e0b'];

export default function ReportsManager() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">Centro de Inteligencia</h4>
          <p className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Análisis de Datos Electoral</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-sm text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors">
            <Filter size={16} /> Ajustar Período
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-campaign-blue text-white rounded-sm text-[10px] font-black uppercase tracking-widest shadow-lg shadow-campaign-blue/20 hover:scale-105 transition-all">
            <Download size={16} /> Exportar PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Support Bar Chart */}
        <div className="bg-white p-8 border border-slate-200 rounded-sm">
          <div className="flex justify-between items-center mb-8">
             <h5 className="font-black text-sm uppercase tracking-tighter italic text-blue-900">Intención de Voto Directo</h5>
             <div className="w-10 h-1 bg-campaign-red" />
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={supportByDistrict}>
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
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    borderRadius: '4px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="support" fill="#1e3a8a" radius={[4, 4, 0, 0]} barSize={40}>
                  {supportByDistrict.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.support > 50 ? '#1e3a8a' : '#dc2626'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Demographic Pie Chart */}
        <div className="bg-white p-8 border border-slate-200 rounded-sm">
          <div className="flex justify-between items-center mb-8">
             <h5 className="font-black text-sm uppercase tracking-tighter italic text-blue-900">Perfil del Votante (Edad)</h5>
             <div className="w-10 h-1 bg-campaign-blue" />
          </div>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={demographicData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {demographicData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="w-1/3 space-y-4">
               {demographicData.map((d, i) => (
                 <div key={i} className="flex flex-col">
                   <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{d.name} AÑOS</span>
                   </div>
                   <span className="text-xl font-black text-slate-900 italic tracking-tighter">{d.value}%</span>
                 </div>
               ))}
            </div>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
        <div className="bg-slate-50 px-8 py-4 border-b border-slate-200">
           <h5 className="font-black text-[10px] uppercase tracking-widest text-slate-500">Documentos Estratégicos Recientes</h5>
        </div>
        <div className="divide-y divide-slate-100">
          {[
            { title: 'Informe de Gestión Territorial - Semana 16', author: 'Coord. General', date: 'Hace 2 horas' },
            { title: 'Análisis de Redes Sociales (Facebook/Tiktok)', author: 'Comunicaciones', date: 'Ayer' },
            { title: 'Resumen Financiero de Aportes Voluntarios', author: 'Tesorería', date: 'Hace 3 días' },
          ].map((report, i) => (
            <div key={i} className="flex items-center justify-between px-8 py-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 text-campaign-blue flex items-center justify-center rounded-sm">
                  <FileText size={20} />
                </div>
                <div>
                  <h6 className="font-black text-slate-900 text-sm tracking-tight uppercase italic">{report.title}</h6>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Generado por: {report.author} • {report.date}</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-sm hover:bg-campaign-red transition-all">Ver</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
