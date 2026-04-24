import React from 'react';
import { ChevronRight } from 'lucide-react';

const mockVolunteers = [
  { id: 1, name: 'Juan Perez', sector: 'Cono Sur', status: 'Activo' },
  { id: 2, name: 'Maria Lopez', sector: 'Talara Alta', status: 'Pendiente' },
  { id: 3, name: 'Pedro Ruiz', sector: 'Negritos', status: 'Activo' },
];

export default function VolunteersTable() {
  return (
    <div className="bg-white border border-slate-200 rounded-sm overflow-hidden" id="volunteers-table">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
        <h4 className="font-black text-xs uppercase tracking-widest text-slate-500">Voluntarios Recientes</h4>
        <button className="text-campaign-blue font-black text-[10px] uppercase tracking-widest hover:underline">Ver Todos</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Nombre</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Sector</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Estado</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Acción</th>
            </tr>
          </thead>
          <tbody className="text-sm font-medium text-slate-600">
            {mockVolunteers.map((vol) => (
              <tr key={vol.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-bold">{vol.name}</td>
                <td className="px-6 py-4 text-xs font-bold uppercase tracking-tight">{vol.sector}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${vol.status === 'Activo' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {vol.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-campaign-blue hover:text-campaign-red"><ChevronRight size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
