import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Heart, ScrollText } from 'lucide-react';

const stats = [
  { icon: Briefcase, label: 'Ingeniero Industrial', value: 'Profesional' },
  { icon: GraduationCap, label: 'Maestría', value: 'Ing. Ambiental' },
  { icon: Heart, label: 'Compromiso', value: 'Con Talara' },
];

export default function About() {
  return (
    <section id="perfil" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="space-y-4">
              <div className="h-48 sm:h-64 bg-campaign-blue rounded-sm overflow-hidden shadow-xl border-4 border-white">
                <img 
                  src="/talara-infra.jpg" 
                  alt="Infraestructura Talara" 
                  className="w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="h-48 bg-campaign-red rounded-sm p-6 text-white shadow-xl flex flex-col justify-end border-b-8 border-campaign-blue">
                <Heart size={32} className="mb-4" />
                <p className="font-display font-black text-xl leading-tight uppercase tracking-tighter">Legado de Honor</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Valores que trascienden</p>
              </div>
            </div>
            <div className="pt-12 space-y-4">
              <div className="h-48 bg-slate-900 rounded-sm p-6 shadow-xl text-white flex flex-col justify-end">
                <GraduationCap size={28} className="mb-4 text-campaign-red" />
                <p className="font-display font-black text-xl leading-tight uppercase tracking-tighter">Formación</p>
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Ingeniería Industrial & Ambiental</p>
              </div>
              <div className="h-64 bg-white rounded-sm overflow-hidden shadow-2xl border-4 border-slate-100 p-2">
                <img 
                  src="/perfil-fito.jpg" 
                  alt="Perfil Fito" 
                  className="w-full h-full object-cover grayscale"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-campaign-red font-black text-xs uppercase tracking-[0.3em] mb-4 block">Trayectoria y Liderazgo</span>
            <h2 className="text-blue-900 font-display font-black text-5xl md:text-7xl mb-8 leading-[0.9] tracking-tighter uppercase">
              CONOCE A <br/>
              <span className="text-campaign-blue italic">FITO SÁNCHEZ.</span>
            </h2>
            
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed border-l-4 border-campaign-red pl-6">
              <p>
                Rodolfo Miguel Sánchez Suyón, más conocido como <span className="font-black text-slate-900 italic">Fito Sánchez</span>, es un hombre forjado en el esfuerzo. Inició su camino como <span className="font-black text-campaign-blue">obrero de construcción civil</span>, conociendo desde las bases la realidad del trabajo duro en nuestra provincia.
              </p>
              
              <p>
                Gracias a su perseverancia, se profesionalizó como <span className="font-black text-slate-900 italic">Ingeniero Industrial</span>, combinando hoy la experiencia del campo con el rigor técnico necesario para gestionar Talara.
              </p>

              <div className="bg-slate-50 p-6 rounded-sm border border-slate-200">
                <p className="font-medium text-slate-900 italic leading-snug">
                  "Hijo del recordado y querido ex-alcalde <span className="text-campaign-blue">Rodolfo Sánchez Torres</span>. Sus enseñanzas de servicio y honestidad me encaminaron a asumir hoy el reto de liderar el progreso de Talara."
                </p>
              </div>

              <p className="text-base text-slate-500 italic">
                Fito representa la unidad entre el conocimiento técnico y el sentimiento del pueblo. Una gestión profesional con el corazón en Talara.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 mt-12 bg-slate-50 p-8 rounded-sm border-t-4 border-campaign-blue">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="inline-flex items-center justify-center w-8 h-8 bg-white border border-slate-200 text-campaign-blue rounded-sm mb-3 shadow-sm">
                    <stat.icon size={16} />
                  </div>
                  <p className="block text-[8px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</p>
                  <p className="block text-xs font-black text-slate-900 uppercase tracking-tight italic mt-1">{stat.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
