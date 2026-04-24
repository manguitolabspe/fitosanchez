import { motion } from 'motion/react';
import { Calendar, ArrowRight, Activity, Megaphone, Zap, Newspaper } from 'lucide-react';

const news = [
  {
    tag: 'Evento',
    title: 'Multitudinario respaldo en el Cono Sur: Talara ya decidió el cambio',
    desc: 'Más de 5,000 personas se reunieron para escuchar las propuestas de infraestructura y salud...',
    date: 'Hace 2 días',
    icon: Megaphone,
    color: 'bg-campaign-red'
  },
  {
    tag: 'Propuesta',
    title: 'Plan "Agua para Todos" transformará el suministro en 100 días',
    desc: 'Fito Sánchez presentó el equipo técnico que ejecutará la modernización del sistema hídrico...',
    date: 'Ayer',
    icon: Zap,
    color: 'bg-campaign-blue'
  },
  {
    tag: 'Comunicado',
    title: 'Fito Sánchez lidera intención de voto en última encuesta provincial',
    desc: 'Los números reflejan un crecimiento sostenido de 12 puntos respecto al mes anterior...',
    date: 'Hoy',
    icon: Newspaper,
    color: 'bg-slate-900'
  }
];

export default function NewsSection() {
  return (
    <section id="noticias" className="py-24 bg-white relative overflow-hidden text-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
             <div className="flex items-center gap-2 mb-4">
                <Activity size={18} className="text-campaign-red" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Prensa & Actualidad</span>
             </div>
             <h2 className="text-5xl font-black text-blue-900 tracking-tighter uppercase italic leading-none">
               Acción <span className="text-campaign-red">Territorial</span>
             </h2>
          </div>
          <button className="flex items-center gap-2 group text-[10px] font-black uppercase tracking-widest text-campaign-blue hover:text-campaign-red transition-colors">
            Ver todas las publicaciones <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {news.map((item, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div className={`aspect-[16/10] ${item.color} mb-8 relative flex items-center justify-center overflow-hidden border-b-8 border-black/10`}>
                 {/* Geometric background pattern */}
                 <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
                 <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent" />
                 
                 <item.icon size={80} className="text-white relative z-10 group-hover:scale-110 transition-transform duration-500 drop-shadow-2xl" />
                 
                 <div className="absolute top-4 left-4 bg-white text-slate-900 px-4 py-1 text-[10px] font-black uppercase tracking-widest italic shadow-lg">
                    {item.tag}
                 </div>
              </div>
              
              <div className="flex items-center gap-2 text-slate-400 text-[10px] font-black uppercase tracking-widest mb-4">
                 <Calendar size={12} /> {item.date}
              </div>
              
              <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic mb-4 group-hover:text-campaign-blue transition-colors leading-tight">
                {item.title}
              </h3>
              
              <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-3">
                {item.desc}
              </p>
              
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-campaign-blue group-hover:text-campaign-red transition-all">
                Abrir informe completo <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
