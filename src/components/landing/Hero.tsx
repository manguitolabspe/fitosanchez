import { motion } from 'motion/react';
import { ChevronRight, Facebook } from 'lucide-react';

export default function Hero() {
  return (
    <section id="inicio" className="relative flex flex-col md:grid md:grid-cols-12 gap-0 overflow-hidden bg-white min-h-[90vh]">
      {/* Left Branding Column (5/12) */}
      <div className="col-span-12 md:col-span-5 flex flex-col justify-center px-6 sm:px-16 bg-white relative overflow-hidden pt-36 md:pt-20 pb-12">
        <div className="absolute -left-20 top-0 w-40 h-full bg-campaign-blue/5 skew-x-12 hidden md:block" />
        
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <span className="inline-block bg-campaign-blue text-white px-3 py-1 text-[10px] sm:text-xs font-bold mb-6 tracking-widest uppercase rounded-sm shadow-lg shadow-campaign-blue/20">
            Provincia de Talara
          </span>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-black text-blue-900 leading-[0.85] mb-8 tracking-tighter uppercase">
            EL CAMBIO <br/>
            <span className="text-campaign-red">QUE TALARA</span> <br/>
            NECESITA.
          </h1>
          
          <p className="text-base sm:text-lg text-slate-600 max-w-sm mb-10 leading-relaxed border-l-4 border-campaign-blue pl-4">
            Gestión con transparencia, seguridad para nuestras familias y agua potable para cada hogar talareño.
          </p>
          
          <div className="flex gap-4 sm:gap-8 mb-10">
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-black text-blue-800 tracking-tighter">2026</p>
              <p className="text-[10px] font-bold uppercase opacity-50 tracking-widest leading-none mt-1">Inicio</p>
            </div>
            <div className="h-10 sm:h-14 w-px bg-slate-200" />
            <div className="text-center">
              <p className="text-3xl sm:text-4xl font-black text-campaign-red tracking-tighter">2030</p>
              <p className="text-[10px] font-bold uppercase opacity-50 tracking-widest leading-none mt-1">Éxito</p>
            </div>
          </div>

          <div className="flex">
            <a
              href="#propuestas"
              className="bg-campaign-red text-white px-8 py-4 rounded-sm font-black text-sm uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 group"
            >
              Nuestra Propuesta
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Right Image Placeholder / Graphic Column (7/12) */}
      <div className="col-span-12 md:col-span-7 bg-campaign-blue relative flex items-center justify-center overflow-hidden min-h-[500px] md:h-full">
        {/* Background Candidate Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-900/10 to-transparent z-10" />
        <img 
          src="/hero-fito.jpg" 
          alt="Fito Sánchez"
          className="absolute inset-0 w-full h-full object-cover z-0 contrast-[1.05]"
          referrerPolicy="no-referrer"
        />
        
        {/* Simple Quote Overlay - Less intrusive */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="absolute bottom-12 left-0 right-0 px-8 md:px-12 z-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="relative">
            <div className="absolute -top-4 -left-4 text-white/10 font-black text-6xl italic select-none">"</div>
            <p className="text-white font-display italic text-xl md:text-2xl lg:text-3xl max-w-lg leading-tight relative drop-shadow-2xl">
              "Mi compromiso es con cada familia de nuestra provincia"
            </p>
          </div>
          
          {/* Repositioned Floating Card - Now as an "Add-on" */}
          <div className="bg-white p-6 shadow-2xl border-b-8 border-campaign-red w-full md:w-72 lg:w-80 rounded-sm">
            <h3 className="font-black text-blue-800 mb-4 uppercase text-[10px] tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2">
              Ejes de Gobierno
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-sm bg-blue-50 flex items-center justify-center text-blue-700 text-[10px] font-black border border-blue-100">01</span>
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">Seguridad Ciudadana</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-sm bg-blue-50 flex items-center justify-center text-blue-700 text-[10px] font-black border border-blue-100">02</span>
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">Agua y Desagüe 24H</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-sm bg-blue-50 flex items-center justify-center text-blue-700 text-[10px] font-black border border-blue-100">03</span>
                <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tight">Empleo Local</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
