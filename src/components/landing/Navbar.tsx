import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Facebook, MessageCircle, Lock } from 'lucide-react';
import Logo from '../shared/Logo';

const navLinks = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Perfil', href: '#perfil' },
  { name: 'Propuestas', href: '#propuestas' },
  { name: 'Contacto', href: '#contacto' },
];

export default function Navbar({ onAdminClick }: { onAdminClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white border-b-4 border-campaign-blue shadow-md py-2' : 'bg-white/80 backdrop-blur-sm shadow-sm py-4 md:bg-transparent md:backdrop-blur-none md:shadow-none'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Logo />
          
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-bold uppercase tracking-tight transition-colors hover:text-campaign-red border-b-2 border-transparent hover:border-campaign-red pb-1 ${
                  isScrolled ? 'text-slate-600' : 'text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://web.facebook.com/FitoSanchezOficial"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-campaign-red text-white px-6 py-2 rounded-sm font-bold shadow-lg transition-all active:scale-95 flex items-center gap-2 uppercase text-xs tracking-widest"
            >
              <Facebook size={16} />
              Súmate
            </a>

            <button 
              onClick={onAdminClick}
              className={`flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest p-2 border-2 transition-all ${
                isScrolled ? 'text-slate-400 border-slate-100 hover:text-campaign-blue hover:border-campaign-blue' : 'text-white/60 border-white/10 hover:text-white hover:border-white'
              }`}
            >
              <Lock size={12} />
              Acceso
            </button>
          </div>

          <button 
            className="md:hidden text-campaign-blue p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-campaign-blue font-bold text-lg border-b border-gray-50 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex gap-4 pt-2">
                <a
                  href="https://web.facebook.com/FitoSanchezOficial"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-campaign-blue text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <Facebook size={20} />
                  Facebook
                </a>
                <button
                  className="flex-1 bg-campaign-red text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  <MessageCircle size={20} />
                  Mensaje
                </button>
              </div>
              <button
                onClick={() => {
                  onAdminClick();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-[10px] py-4 bg-slate-50 mt-4"
              >
                <Lock size={14} /> Acceso de Campaña
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
