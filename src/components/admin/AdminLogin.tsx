import React, { useState } from 'react';
import { Mail, Lock, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginProps {
  onClose: () => void;
  onLogin: (e: React.FormEvent) => void;
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
}

export default function AdminLogin({ onClose, onLogin, email, setEmail, password, setPassword }: AdminLoginProps) {
  const [localErrors, setLocalErrors] = useState<{user?: string, pass?: string}>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: {user?: string, pass?: string} = {};
    if (!email) errors.user = 'Usuario requerido';
    if (!password) errors.pass = 'Contraseña requerida';

    if (Object.keys(errors).length > 0) {
      setLocalErrors(errors);
      return;
    }

    setLocalErrors({});
    onLogin(e);
  };

  return (
    <div className="flex flex-col md:flex-row h-full flex-1">
      {/* ... Left side content ... */}
      <div className="w-full md:w-1/2 bg-campaign-blue p-12 text-white flex flex-col justify-between">
        <div>
          <h2 className="text-4xl font-black italic tracking-tighter mb-4">CENTRO DE<br/>OPERACIONES</h2>
          <p className="text-blue-100/70 font-bold uppercase tracking-widest text-xs">Acceso Restringido - Personal Autorizado</p>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-sm font-medium">
            <div className="w-8 h-8 rounded-sm bg-white/10 flex items-center justify-center">01</div>
            <span>Gestión de Voluntarios</span>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium">
            <div className="w-8 h-8 rounded-sm bg-white/10 flex items-center justify-center">02</div>
            <span>Control de Bases Provinciales</span>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 p-12 relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors"
          id="close-login-btn"
        >
          <X size={24} />
        </button>
        
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-slate-50 border-2 border-slate-100 rounded-sm flex items-center justify-center mx-auto mb-4">
            <Lock className="text-campaign-blue" />
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase italic">Iniciar Sesión</h3>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Ingrese sus credenciales de campaña</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="space-y-1">
            <label className="form-label-premium">Usuario de Campaña</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="admin"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setLocalErrors(prev => ({...prev, user: undefined}));
                }}
                className={`form-input-premium pl-12 ${localErrors.user ? 'form-input-error' : ''}`}
              />
            </div>
            <AnimatePresence>
              {localErrors.user && (
                <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="error-message-premium">
                  <AlertCircle size={10} /> {localErrors.user}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          
          <div className="space-y-1">
            <label className="form-label-premium">Contraseña Maestra</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="password" 
                placeholder="123456"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setLocalErrors(prev => ({...prev, pass: undefined}));
                }}
                className={`form-input-premium pl-12 ${localErrors.pass ? 'form-input-error' : ''}`}
              />
            </div>
            <AnimatePresence>
              {localErrors.pass && (
                <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="error-message-premium">
                  <AlertCircle size={10} /> {localErrors.pass}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          <button 
            type="submit"
            className="w-full bg-campaign-blue text-white py-4 rounded-sm font-black uppercase tracking-widest text-sm shadow-xl shadow-campaign-blue/40 hover:bg-campaign-red active:scale-95 transition-all flex items-center justify-center gap-2"
            id="login-submit-btn"
          >
            Sincronizar Panel
          </button>
        </form>
        
        <p className="text-center mt-8 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          ¿Problemas de acceso? Contacte a soporte IT
        </p>
      </div>
    </div>
  );
}
