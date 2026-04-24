import { motion } from 'motion/react';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-campaign-blue flex items-center justify-center rounded-sm shadow-md">
        <span className="text-white font-black text-2xl">A</span>
      </div>
      <div>
        <h1 className="font-display font-black text-blue-900 text-lg leading-none italic uppercase tracking-tighter">FITO SÁNCHEZ</h1>
        <p className="font-display font-bold text-campaign-red text-[8px] uppercase tracking-widest leading-none mt-1">Alcalde 2026-2030</p>
      </div>
    </div>
  );
}
