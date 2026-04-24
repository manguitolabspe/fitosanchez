import { motion } from 'motion/react';
import { Facebook, Mail, Phone, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import Logo from '../shared/Logo';

export default function Contact() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contacto" className="bg-slate-900 text-white pt-24 pb-12 border-t-8 border-campaign-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-16 mb-20">
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white inline-block p-4 rounded-sm shadow-xl shadow-white/5">
              <Logo />
            </div>
            <p className="text-xl text-slate-400 max-w-md leading-relaxed border-l-2 border-campaign-red pl-6">
              Es el momento de unir fuerzas por nuestra provincia. Súmate a la campaña que busca el progreso honesto y técnico para Talara.
            </p>
            <div className="flex gap-4">
              <a
                href="https://web.facebook.com/FitoSanchezOficial"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white/10 text-white rounded-sm flex items-center justify-center hover:bg-campaign-blue transition-all border border-white/10"
              >
                <Facebook size={20} />
              </a>
              <button className="w-12 h-12 bg-white/10 text-white rounded-sm flex items-center justify-center hover:bg-campaign-red transition-all border border-white/10">
                <MessageCircle size={20} />
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display font-black text-campaign-red uppercase tracking-[0.2em] text-xs mb-8 border-b border-white/10 pb-4">Navegación</h4>
            <ul className="space-y-4">
              <li><a href="#inicio" className="text-slate-400 hover:text-white transition-colors font-bold text-sm uppercase tracking-tight">Inicio del Sitio</a></li>
              <li><a href="#perfil" className="text-slate-400 hover:text-white transition-colors font-bold text-sm uppercase tracking-tight">Biografía Fito S.</a></li>
              <li><a href="#propuestas" className="text-slate-400 hover:text-white transition-colors font-bold text-sm uppercase tracking-tight">Ejes de Gobierno</a></li>
              <li><a href="https://web.facebook.com/FitoSanchezOficial" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors font-bold text-sm uppercase tracking-tight italic">#TalaraUnida</a></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="font-display font-black text-campaign-blue uppercase tracking-[0.2em] text-xs mb-8 border-b border-white/10 pb-4">Contacto Digital</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center group-hover:bg-campaign-blue transition-colors">
                  <MapPin className="text-campaign-red" size={20} />
                </div>
                <span className="text-slate-300 font-bold text-xs uppercase tracking-tight mt-1">Provincia de Talara,<br/> Piura - Perú</span>
              </li>
              <li className="flex items-center gap-4 group min-w-0">
                <div className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center group-hover:bg-campaign-blue transition-colors shrink-0">
                  <Mail className="text-campaign-red" size={20} />
                </div>
                <span className="text-slate-300 font-bold text-xs lowercase tracking-tight italic break-all">comunicaciones.fitosanchez@gmail.com</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-sm flex items-center justify-center group-hover:bg-campaign-blue transition-colors shrink-0">
                  <Facebook className="text-campaign-red" size={20} />
                </div>
                <span className="text-slate-300 font-bold text-xs uppercase tracking-tight">Fito Sánchez S. -Talara.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8 text-center">
          <div className="text-left">
            <p className="text-[10px] font-bold uppercase tracking-widest leading-loose text-slate-500">
              © 2026 Fito Sánchez - Candidato Provincial <br />
              <span className="text-campaign-red">#FitoSiCumple</span> | Alianza por el Progreso de Talara
            </p>
          </div>
          
          <button 
            onClick={scrollToTop}
            className="group flex flex-col items-center gap-2 text-white font-black text-[10px] uppercase tracking-widest hover:text-campaign-red transition-colors"
          >
            <div className="w-12 h-12 border-2 border-white/10 rounded-sm flex items-center justify-center group-hover:border-campaign-red transition-colors">
              <ArrowUp size={18} />
            </div>
            Volver
          </button>
        </div>
      </div>
    </footer>
  );
}
