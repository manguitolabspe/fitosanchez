import React from 'react';
import { Search, Plus, Filter, MoreHorizontal, Mail, Phone, MapPin } from 'lucide-react';

const volunteersData = [
  { id: 1, name: 'Juan Perez', email: 'juan.perez@email.com', phone: '945 123 456', sector: 'Cono Sur', role: 'Coordinador', status: 'Activo' },
  { id: 2, name: 'Maria Lopez', email: 'm.lopez@gmail.com', phone: '921 555 777', sector: 'Talara Alta', role: 'Brigadista', status: 'Pendiente' },
  { id: 3, name: 'Pedro Ruiz', email: 'pruiz_talara@yahoo.com', phone: '998 000 111', sector: 'Negritos', role: 'Seguimiento', status: 'Activo' },
  { id: 4, name: 'Ana Garcia', email: 'ana.g88@gmail.com', phone: '956 222 333', sector: 'Cercado', role: 'Marketing', status: 'Desactivado' },
  { id: 5, name: 'Carlos Sosa', email: 'csosa@outlook.com', phone: '912 777 888', sector: 'San Pedro', role: 'Logística', status: 'Activo' },
];

export default function VolunteersManager() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar voluntario por nombre, DNI o sector..." 
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-sm focus:ring-2 focus:ring-campaign-blue outline-none font-medium text-sm"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-sm text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-colors">
            <Filter size={16} /> Filtrar
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-campaign-red text-white rounded-sm text-[10px] font-black uppercase tracking-widest shadow-lg shadow-campaign-red/20 hover:scale-105 transition-all active:scale-95">
            <Plus size={16} /> Nuevo Registro
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Voluntario</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Contacto</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Sector / Función</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Estado</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {volunteersData.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-400 group-hover:bg-campaign-blue group-hover:text-white transition-colors">
                        {v.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 uppercase tracking-tighter italic">{v.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: {202600 + v.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6 font-medium">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                        <Mail size={12} className="text-slate-300" /> {v.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs font-bold">
                        <Phone size={12} className="text-slate-300" /> {v.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-blue-900 text-[10px] font-black uppercase tracking-widest">
                        <MapPin size={10} className="text-campaign-blue" /> {v.sector}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 px-2 py-0.5 rounded-sm">{v.role}</span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <span className={`px-3 py-1 rounded-sm text-[10px] font-black uppercase tracking-widest ${
                      v.status === 'Activo' ? 'bg-green-100 text-green-700' : 
                      v.status === 'Pendiente' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {v.status}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-right">
                    <button className="text-slate-300 hover:text-slate-900 transition-colors">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100 flex justify-between items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <span>Mostrando 5 de 452 voluntarios</span>
          <div className="flex gap-4">
            <button className="hover:text-campaign-blue transition-colors">Anterior</button>
            <button className="hover:text-campaign-blue transition-colors">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  );
}
