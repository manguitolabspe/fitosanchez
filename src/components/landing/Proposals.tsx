import { motion } from 'motion/react';
import { Droplets, ShieldCheck, HardHat, TreePine, Lightbulb, Users, ChevronRight } from 'lucide-react';

const proposals = [
  {
    icon: Droplets,
    title: 'Agua para Todos',
    description: 'Gestión eficiente para garantizar el suministro de agua potable las 24 horas en toda la provincia.',
    color: 'bg-blue-500'
  },
  {
    icon: ShieldCheck,
    title: 'Talara Segura',
    description: 'Fortalecimiento de serenazgo y tecnología de vigilancia para la tranquilidad de nuestras familias.',
    color: 'bg-red-500'
  },
  {
    icon: HardHat,
    title: 'Infraestructura Moderna',
    description: 'Pavimentación, mejores parques y modernización del mercado central para potenciar el comercio.',
    color: 'bg-yellow-600'
  },
  {
    icon: TreePine,
    title: 'Cuidado Ambiental',
    description: 'Programas de reciclaje y gestión de residuos apoyados en conocimiento técnico especializado.',
    color: 'bg-green-600'
  },
  {
    icon: Users,
    title: 'Unidad del Pueblo',
    description: 'Presupuestos participativos reales donde las juntas vecinales deciden las obras prioritarias.',
    color: 'bg-blue-800'
  },
  {
    icon: Lightbulb,
    title: 'Oportunidad Laboral',
    description: 'Alianzas estratégicas para que la mano de obra talareña sea la prioridad en los grandes proyectos.',
    color: 'bg-orange-500'
  }
];

export default function Proposals() {
  return (
    <section id="propuestas" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div className="max-w-2xl">
              <span className="text-campaign-blue font-black text-xs uppercase tracking-[0.3em] mb-4 block">Nuestro Plan de Gobierno</span>
              <h2 className="text-blue-900 font-display font-black text-5xl md:text-7xl leading-[0.9] tracking-tighter">
                PROPUESTAS <br/>
                <span className="text-campaign-red italic">PARA TALARA.</span>
              </h2>
            </div>
            <p className="text-lg text-slate-500 max-w-sm border-l-4 border-campaign-blue pl-6">
              Soluciones técnicas y de gestión real para cerrar las brechas que nuestra provincia demanda hace décadas.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-slate-200">
          {proposals.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-10 border-r border-b border-slate-200 hover:bg-slate-900 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-campaign-blue/5 group-hover:bg-campaign-red/20 transition-colors -rotate-45 translate-x-12 -translate-y-12" />
              
              <div className={`w-12 h-12 ${item.color} flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 transition-transform rounded-sm`}>
                <item.icon size={24} />
              </div>
              
              <h3 className="text-2xl font-display font-black text-blue-900 mb-4 leading-tight uppercase group-hover:text-white transition-colors">{item.title}</h3>
              <p className="text-slate-500 group-hover:text-slate-300 transition-colors text-sm font-medium leading-relaxed">{item.description}</p>
              
              <div className="mt-8 flex items-center gap-2 text-[10px] font-black text-campaign-red uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all">
                Ver detalle <ChevronRight size={14} />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-24 bg-blue-900 text-white p-12 rounded-sm relative overflow-hidden border-b-8 border-campaign-red shadow-2xl"
        >
           <div className="absolute top-0 right-0 w-96 h-full bg-campaign-blue/10 animate-pulse skew-x-12" />
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="max-w-xl">
                <h3 className="text-4xl font-display font-black mb-4 uppercase tracking-tighter">Plan Maestro 2026-2030</h3>
                <p className="text-blue-200 text-lg font-light leading-relaxed">
                  Basamos nuestra propuesta en un diagnóstico real de la provincia. Descarga el plan completo y sé parte del cambio.
                </p>
              </div>
              <button 
                onClick={() => alert("El Plan de Gobierno estará disponible próximamente para su descarga.")}
                className="bg-white text-campaign-blue hover:bg-campaign-red hover:text-white px-10 py-5 rounded-sm font-black transition-all active:scale-95 shadow-2xl uppercase tracking-widest text-sm"
              >
                Descargar Plan Completo
              </button>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
