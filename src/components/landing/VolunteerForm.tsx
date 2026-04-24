import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserPlus, Send, CheckCircle, AlertCircle } from 'lucide-react';

interface FormErrors {
  name?: string;
  dni?: string;
  phone?: string;
}

export default function VolunteerForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  
  const validateForm = (formData: FormData) => {
    const newErrors: FormErrors = {};
    const name = formData.get('name') as string;
    const dni = formData.get('dni') as string;
    const phone = formData.get('phone') as string;

    if (!name || name.length < 3) newErrors.name = 'Nombre demasiado corto';
    if (!dni || dni.length !== 8) newErrors.dni = 'DNI debe tener 8 dígitos';
    if (!phone || phone.length < 9) newErrors.phone = 'Celular no válido';

    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section id="unete" className="py-24 bg-blue-900 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-campaign-red/10 skew-x-12 translate-x-24" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl font-black text-white tracking-tighter uppercase italic leading-tight mb-6">
                ¡Sé parte de la <span className="text-campaign-red underline decoration-4 underline-offset-8">Victoria!</span>
              </h2>
              <p className="text-blue-100 text-lg font-medium max-w-lg mb-8">
                Estamos construyendo el movimiento más grande de la historia de Talara. Tu talento y tu compromiso son el motor del cambio.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: 'Defensores del Voto', desc: 'Capacitación para personeros y veedores.' },
                  { title: 'Brigadas Territoriales', desc: 'Caminatas y despliegue casa por casa.' },
                  { title: 'Activismo Digital', desc: 'Difusión estratégica en redes sociales.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle className="text-campaign-red" size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-black text-sm uppercase tracking-widest">{item.title}</h4>
                      <p className="text-blue-200/60 text-xs font-bold leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 shadow-2xl border-b-8 border-campaign-red"
          >
            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="form-label-premium">Nombre Completo</label>
                    <input 
                      name="name"
                      type="text" 
                      className={`form-input-premium ${errors.name ? 'form-input-error' : ''}`}
                      placeholder="Ej: Juan Perez"
                      onChange={() => clearError('name')}
                    />
                    <AnimatePresence>
                      {errors.name && (
                        <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="error-message-premium">
                          <AlertCircle size={10} /> {errors.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                  <div className="space-y-1">
                    <label className="form-label-premium">DNI</label>
                    <input 
                      name="dni"
                      type="text" 
                      maxLength={8}
                      className={`form-input-premium ${errors.dni ? 'form-input-error' : ''}`}
                      placeholder="00000000"
                      onChange={() => clearError('dni')}
                    />
                    <AnimatePresence>
                      {errors.dni && (
                        <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="error-message-premium">
                          <AlertCircle size={10} /> {errors.dni}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="form-label-premium">Celular / WhatsApp</label>
                  <input 
                    name="phone"
                    type="tel" 
                    className={`form-input-premium ${errors.phone ? 'form-input-error' : ''}`}
                    placeholder="999 999 999"
                    onChange={() => clearError('phone')}
                  />
                  <AnimatePresence>
                    {errors.phone && (
                      <motion.span initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="error-message-premium">
                        <AlertCircle size={10} /> {errors.phone}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>

                <div className="space-y-1">
                  <label className="form-label-premium">Mi Sector (Residencia)</label>
                  <div className="relative">
                    <select name="sector" className="form-input-premium appearance-none pr-10">
                      <option>Talara Alta</option>
                      <option>Cono Sur</option>
                      <option>Cercado</option>
                      <option>San Pedro</option>
                      <option>Negritos</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-campaign-blue text-white py-4 font-black uppercase tracking-widest text-sm shadow-xl shadow-campaign-blue/20 hover:bg-campaign-red transition-all flex items-center justify-center gap-2 transform active:scale-95"
                >
                  <UserPlus size={18} /> Quiero unirme ahora
                </button>
              </form>
            ) : (
              <div className="py-20 text-center animate-in zoom-in-95 duration-500">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 uppercase italic tracking-tighter">¡Registro Exitoso!</h3>
                <p className="text-slate-500 font-bold text-sm mt-2">Un coordinador se pondrá en contacto contigo muy pronto.</p>
              </div>
            )}
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight text-center mt-6">
              Tus datos están protegidos por nuestra política de privacidad de campaña.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
