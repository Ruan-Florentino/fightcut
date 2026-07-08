import React from 'react';
import { Shield, Target, Flame, CheckSquare } from 'lucide-react';

export function ArsenalDoCamp() {
  const items = [
    { label: 'WRESTLING', desc: 'Controle de base', icon: Shield, bg: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80' },
    { label: 'GRAPPLING', desc: 'Pressão constante', icon: Target, bg: 'https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=600&q=80' },
    { label: 'CARDIO DE CORTE', desc: 'Gás até a pesagem', icon: Flame, bg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80' },
    { label: 'DISCIPLINA', desc: 'Sem improviso', icon: CheckSquare, bg: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80' },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8e9299]">ARSENAL DO CAMP</h3>
      <div className="grid grid-cols-2 gap-2">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="camp-card p-3 group hover:border-white/10 transition-colors overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale mix-blend-luminosity opacity-20 transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${item.bg}')` }}
              />
              <div className="camp-texture-stone opacity-30" />
              <div className="relative z-10 flex flex-col items-start gap-2">
                <Icon size={16} className="text-[#c9a45c]" />
                <div>
                  <div className="text-[11px] font-black text-white uppercase tracking-wider leading-none mb-1 drop-shadow-md">
                    {item.label}
                  </div>
                  <div className="text-[8px] font-bold text-[#8e9299] uppercase tracking-[0.1em] leading-tight drop-shadow-md">
                    {item.desc}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
