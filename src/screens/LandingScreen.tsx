import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/Button';
import { ShieldAlert } from 'lucide-react';
import fighterBg from '../assets/images/dagestan_mountain_fighter_camp_1783175610686.jpg';

interface LandingScreenProps {
  onStart: () => void;
  onShowPro: () => void;
}

export function LandingScreen({ onStart, onShowPro }: LandingScreenProps) {
  return (
    <div className="h-screen w-full bg-[#070A0F] text-white relative overflow-hidden flex flex-col">
      {/* Full Screen Image Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div 
          className="dagestan-bg"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1595078475328-1ab05d41660c?auto=format&fit=crop&w=1200&q=80")' }}
        />
        <div className="fog-overlay" />
        <div className="stone-overlay" />
        <div className="cold-vignette" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col p-6 pt-16">
        {/* Top Header / Logo Area */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <div className="flex items-center gap-1.5 px-6 py-2 bg-gradient-to-b from-white/10 to-transparent rounded-sm border border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.5)] relative overflow-hidden backdrop-blur-md">
            <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent pointer-events-none" />
            <span className="text-xl font-display font-black tracking-widest uppercase text-white drop-shadow-md">
              FIGHT<span className="text-fc-crimson">CUT</span>
            </span>
          </div>
        </motion.div>

        {/* Spacer to push content to bottom */}
        <div className="flex-1" />

        {/* Bottom Content & Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="w-full space-y-8 mb-4"
        >
          <div className="text-center space-y-3">
            <h1 className="text-6xl font-display font-black tracking-tighter leading-[0.85] uppercase text-white drop-shadow-2xl">
              ENTRE EM<br />MODO CAMP.
            </h1>
            <p className="text-[#8e9299] font-bold text-[12px] tracking-[0.2em] uppercase">
              Bata o peso sem perder gás.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <Button 
              size="lg" 
              className="w-full text-[12px] h-14 bg-fc-crimson hover:bg-fc-crimson-dark shadow-[0_0_20px_rgba(185,28,28,0.4)] transition-all font-black tracking-[0.2em] uppercase rounded-sm border border-white/10 relative overflow-hidden group" 
              onClick={onStart}
            >
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0px, #000 2px, transparent 2px, transparent 8px)' }} />
              <span className="relative z-10">MONTAR MEU CAMP</span>
            </Button>
            <div className="text-center pt-2">
              <span className="text-[10px] font-black tracking-widest uppercase text-[#8e9299]">Sem improviso até a pesagem.</span>
            </div>
            <Button 
              variant="ghost" 
              className="w-full tracking-[0.2em] uppercase text-[10px] font-bold text-[#8e9299] hover:text-white transition-all rounded-sm" 
              onClick={onShowPro}
            >
              VER PLANOS
            </Button>
          </div>

          {/* Footer warning */}
          <div className="flex items-start justify-center gap-2 mt-8 pt-6 border-t border-white/5 opacity-50">
            <ShieldAlert size={12} className="text-white mt-0.5 shrink-0" />
            <p className="text-[9px] text-center text-white/80 max-w-[280px] leading-relaxed">
              Use o FightCut como ferramenta de organização. Para cortes de peso, conte com treinador, nutricionista ou médico.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
