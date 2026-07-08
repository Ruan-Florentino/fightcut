import React from 'react';
import { Activity, Plus, ShieldAlert } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { TrainingSession } from '../../types';
import { format } from 'date-fns';

const SUGGESTIONS = [
  { title: 'Caminhada Inclinada', time: '30-45 min', intensity: 'Leve/Moderada', desc: 'Ideal para preservar recuperação.' },
  { title: 'Bike Moderada', time: '25-40 min', intensity: 'Baixo Impacto', desc: 'Boa para dias pós-luta.' },
  { title: 'Zona 2 Contínua', time: '35-50 min', intensity: 'Ritmo Controlado', desc: 'Bom para camp longo.' },
  { title: 'Escada', time: '15-25 min', intensity: 'Intenso', desc: 'Não usar todo dia.' },
];

export function CardioSuggestions() {
  const { saveTrainingSession, addXP } = useAppStore();
  const today = format(new Date(), 'yyyy-MM-dd');

  const handleAdd = (sug: typeof SUGGESTIONS[0]) => {
    const session: TrainingSession = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'Cardio',
      duration: parseInt(sug.time.split('-')[0]),
      intensity: sug.intensity.includes('Intenso') ? 'Intenso' : 'Moderado',
      feeling: 'inteiro',
      notes: `${sug.title} - ${sug.desc}`
    };
    saveTrainingSession(today, session);
    addXP(10);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-[14px] font-display font-black text-white uppercase tracking-widest">Cardio de Corte</h3>
          <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Escolha sem matar o gás</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {SUGGESTIONS.map((sug, i) => (
          <div key={i} className="camp-card p-4 flex flex-col justify-between group relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=300&q=80')] opacity-[0.15] mix-blend-luminosity grayscale bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
            <div className="camp-texture-carbon opacity-50" />
            <div className="relative z-10">
              <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center mb-3 text-[#8e9299] group-hover:bg-fc-crimson/10 group-hover:text-fc-crimson transition-colors border border-white/5">
                <Activity size={16} />
              </div>
              <h4 className="font-display font-black text-white text-sm uppercase tracking-wide mb-1 drop-shadow-md">{sug.title}</h4>
              <p className="text-[8px] font-black text-fc-crimson uppercase tracking-[0.2em] mb-2">{sug.time} • {sug.intensity}</p>
              <p className="text-[9px] font-bold text-[#8e9299] leading-relaxed mb-4 drop-shadow-md">{sug.desc}</p>
            </div>
            <button 
              onClick={() => handleAdd(sug)}
              className="w-full py-2 bg-black/40 border border-white/10 rounded-sm text-[9px] font-black uppercase tracking-[0.2em] text-[#8e9299] hover:bg-fc-crimson hover:text-white hover:border-fc-crimson transition-all flex items-center justify-center gap-1 relative z-10 backdrop-blur-sm shadow-md"
            >
              <Plus size={12} /> REGISTRAR
            </button>
          </div>
        ))}
      </div>

      <div className="bg-fc-crimson/10 border border-fc-crimson/30 p-3 rounded-sm flex items-start gap-3 mt-4">
        <ShieldAlert size={16} className="text-fc-crimson flex-shrink-0 mt-0.5" />
        <p className="text-[9px] font-bold text-fc-crimson/90 uppercase tracking-widest leading-relaxed">
          Cardio em excesso pode roubar recuperação. Ajuste o volume com seu treinador.
        </p>
      </div>
    </div>
  );
}
