import React from 'react';
import { Calendar as CalendarIcon, MapPin, Clock, ChevronRight } from 'lucide-react';

const events = [
  {
    date: '25 Abr',
    time: '18:00',
    title: 'Gran Mitin Talara Alta',
    location: 'Plaza Principal - Sector C',
    category: 'Mitin',
    color: 'bg-red-500'
  },
  {
    date: '26 Abr',
    time: '15:30',
    title: 'Caminata Casa por Casa',
    location: 'Barrio Particular',
    category: 'Caminata',
    color: 'bg-blue-500'
  },
  {
    date: '28 Abr',
    time: '09:00',
    title: 'Reunion con Gremio de Pescadores',
    location: 'Puerto de Talara',
    category: 'Institucional',
    color: 'bg-green-500'
  }
];

export default function CampaignCalendar() {
  return (
    <div className="bg-white p-6 border border-slate-200 rounded-sm h-full">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h4 className="font-black text-xs uppercase tracking-widest text-slate-500">Agenda de Campaña</h4>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mt-1">Próximos eventos programados</p>
        </div>
        <CalendarIcon className="text-slate-300" size={20} />
      </div>

      <div className="space-y-6">
        {events.map((event, i) => (
          <div key={i} className="flex gap-4 group cursor-pointer">
            <div className={`w-12 h-12 ${event.color} text-white rounded-sm flex flex-col items-center justify-center shrink-0 shadow-lg shadow-blue-900/5 group-hover:scale-110 transition-transform`}>
              <span className="text-[10px] font-black uppercase leading-none">{event.date.split(' ')[1]}</span>
              <span className="text-sm font-black italic leading-none">{event.date.split(' ')[0]}</span>
            </div>
            
            <div className="flex-1 min-w-0 border-b border-slate-50 pb-4 group-last:border-0 group-last:pb-0">
               <h5 className="font-black text-slate-900 text-sm tracking-tighter uppercase italic group-hover:text-campaign-blue transition-colors line-clamp-1">
                 {event.title}
               </h5>
               <div className="flex flex-col gap-1 mt-1">
                 <div className="flex items-center gap-1.5 text-slate-400">
                    <MapPin size={10} />
                    <span className="text-[10px] font-bold uppercase tracking-tight">{event.location}</span>
                 </div>
                 <div className="flex items-center gap-1.5 text-slate-400">
                    <Clock size={10} />
                    <span className="text-[10px] font-bold uppercase tracking-tight">{event.time} HRS</span>
                 </div>
               </div>
            </div>
            
            <div className="flex items-center">
              <ChevronRight size={14} className="text-slate-300 group-hover:text-campaign-blue transition-colors" />
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full mt-8 py-3 bg-slate-50 border border-slate-100 rounded-sm text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-campaign-blue hover:text-white hover:border-campaign-blue transition-all">
        Gestionar Calendario Completo
      </button>
    </div>
  );
}
