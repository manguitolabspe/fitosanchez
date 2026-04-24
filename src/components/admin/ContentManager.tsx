import React, { useState } from 'react';
import { Type, Image as ImageIcon, Send, Save, Eye, RefreshCw } from 'lucide-react';

const sections = [
  { id: 'hero', label: 'Inicio / Hero' },
  { id: 'proposals', label: 'Propuestas' },
  { id: 'about', label: 'Biografía' },
  { id: 'contact', label: 'Contacto' },
];

export default function ContentManager() {
  const [activeSection, setActiveSection] = useState('hero');

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center bg-white p-6 border border-slate-200 rounded-sm">
        <div>
          <h4 className="font-black text-xs uppercase tracking-widest text-slate-400 mb-1">Public Content System</h4>
          <p className="text-xl font-black text-slate-900 tracking-tighter uppercase italic">Gestor de Contenidos (CMS)</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-colors">
            <Eye size={14} /> Vista Previa
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all">
            <Save size={14} /> Publicar Cambios
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sections Tabs */}
        <div className="w-64 space-y-1">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setActiveSection(s.id)}
              className={`w-full text-left px-5 py-4 rounded-sm transition-all flex items-center justify-between group ${
                activeSection === s.id 
                  ? 'bg-blue-900 text-white shadow-xl shadow-blue-900/10' 
                  : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100'
              }`}
            >
              <span className="text-[10px] font-black uppercase tracking-widest">{s.label}</span>
              <RefreshCw size={12} className={`opacity-0 group-hover:opacity-100 transition-opacity ${activeSection === s.id ? 'text-blue-400' : 'text-slate-300'}`} />
            </button>
          ))}
        </div>

        {/* Editor Area */}
        <div className="flex-1 bg-white border border-slate-200 rounded-sm p-8">
          <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-100">
            <div className="w-10 h-10 bg-slate-50 flex items-center justify-center rounded-sm">
              <Type size={20} className="text-campaign-blue" />
            </div>
            <div>
              <h5 className="font-black text-slate-900 uppercase tracking-tight italic">Editando: {sections.find(s => s.id === activeSection)?.label}</h5>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Modifique los campos para actualizar la web</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Título Principal</label>
                <input 
                  type="text" 
                  defaultValue="Fito Sánchez - Alcalde de Talara 2026-2030"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-campaign-blue focus:ring-1 focus:ring-campaign-blue outline-none transition-all font-bold text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Eslogan de Campaña</label>
                <input 
                  type="text" 
                  defaultValue="¡Unidos por el Cambio que Talara Merece!"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-campaign-blue focus:ring-1 focus:ring-campaign-blue outline-none transition-all font-bold text-sm"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Descripción Destacada</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 focus:border-campaign-blue focus:ring-1 focus:ring-campaign-blue outline-none transition-all font-medium text-sm resize-none"
                defaultValue="Trabajando juntos para construir una ciudad moderna, transparente y con oportunidades para todos los talareños. Nuestra prioridad es el bienestar de tu familia."
              />
            </div>

            <div className="p-6 bg-slate-50 border-l-4 border-campaign-blue rounded-sm">
               <div className="flex items-center gap-2 mb-4">
                 <ImageIcon size={16} className="text-slate-400" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Recurso Multimedia Principal</span>
               </div>
               <div className="flex items-center gap-6">
                  <div className="w-32 h-20 bg-slate-200 rounded-sm flex items-center justify-center border border-dashed border-slate-300">
                     <ImageIcon size={24} className="text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-slate-600 mb-2">hero_candidate_portrait.jpg</p>
                    <button className="text-[10px] font-black uppercase tracking-widest text-campaign-blue hover:text-campaign-red transition-colors flex items-center gap-1">
                      <Send size={12} /> Cambiar Imagen
                    </button>
                  </div>
               </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex justify-end">
              <button className="px-8 py-3 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-sm hover:bg-campaign-red transition-all flex items-center gap-2 shadow-xl shadow-slate-900/10">
                <Save size={14} /> Guardar Borrador
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
