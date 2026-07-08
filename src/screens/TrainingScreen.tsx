import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Activity, Shield, Moon, Plus, CheckCircle2, Flame, AlertTriangle, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { RecordTrainingModal } from './training/RecordTrainingModal';
import { CardioSuggestions } from './training/CardioSuggestions';
import { TrainingSession } from '../types';
import { Button } from '../components/Button';
import { SafeImageBackground } from '../components/SafeImageBackground';

export function TrainingScreen() {
  const { profile, trainingHistory, removeTrainingSession, metabolism, dietHistory, saveTrainingSession } = useAppStore();
  const today = format(new Date(), 'yyyy-MM-dd');
  
  // ensure we have an array of sessions, initialize if undefined
  const todayTraining = trainingHistory[today] || { sessions: [] };
  const todayDiet = dietHistory[today];

  const [showRecordModal, setShowRecordModal] = useState(false);

  // Initialize training for today if it doesn't exist
  useEffect(() => {
    if (!trainingHistory[today] || !Array.isArray(trainingHistory[today].sessions)) {
       saveTrainingSession(today, { id: 'init', type: 'init', duration: 0, intensity: 'Leve', feeling: 'inteiro', notes: '' });
       setTimeout(() => removeTrainingSession(today, 'init'), 100);
    }
  }, [trainingHistory, saveTrainingSession, removeTrainingSession, today]);

  if (!profile) return null;

  // Camp Gas Status Logic
  const deficit = metabolism?.deficit || 0;
  const isAggressiveDeficit = deficit > 500;
  const sessions = Array.isArray(todayTraining.sessions) ? todayTraining.sessions : [];
  const hasIntenseTraining = sessions.some((s: any) => s.intensity === 'Intenso' || s.intensity === 'Guerra');
  const lowCalories = todayDiet && metabolism && todayDiet.caloriesConsumed < metabolism.bmr && todayDiet.caloriesConsumed > 0;

  let gasStatus = { title: 'GÁS PRESERVADO', color: 'text-[#c9a45c]', bg: 'bg-[#c9a45c]/10 border-[#c9a45c]/30', msg: 'Controle bom. Corte sem matar o rendimento.', icon: CheckCircle2 };
  
  if (isAggressiveDeficit) {
    gasStatus = { title: 'RISCO DE PERFORMANCE', color: 'text-fc-crimson', bg: 'bg-fc-crimson/10 border-fc-crimson/30', msg: 'Déficit acima do recomendado. Performance pode cair.', icon: AlertTriangle };
  } else if (hasIntenseTraining && lowCalories) {
    gasStatus = { title: 'ATENÇÃO AO GÁS', color: 'text-fc-crimson', bg: 'bg-fc-crimson/10 border-fc-crimson/30', msg: 'Treino pesado com baixa ingestão hoje. Cuidado.', icon: AlertTriangle };
  }

  return (
    <div className="space-y-8 pb-20 relative min-h-screen">
      {/* Background for Training Screen */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1571019613576-2b22c76fd955?auto=format&fit=crop&w=1200&q=80"
          fallbackType="wrestlingCamp"
          className="absolute inset-0"
          overlayOpacity={0.4}
        />
      </div>

      {/* Header */}
      <div className="flex justify-between items-start relative z-10">
        <div>
          <h2 className="text-3xl font-display font-black uppercase tracking-tight text-white leading-none mb-1">
            TREINO DO CAMP
          </h2>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#8e9299] uppercase">
            Gás, luta e recuperação sob controle.
          </p>
        </div>
      </div>

      {/* Camp Gas Status */}
      <div className={`p-4 rounded-sm border ${gasStatus.bg} flex items-start gap-4 relative overflow-hidden`}>
        <div className="camp-texture-stone opacity-30" />
        <gasStatus.icon size={24} className={`${gasStatus.color} flex-shrink-0 mt-1 relative z-10`} />
        <div className="relative z-10">
          <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em] mb-1">STATUS DO CAMP</p>
          <h4 className={`font-display font-black text-lg uppercase tracking-widest ${gasStatus.color} mb-1`}>{gasStatus.title}</h4>
          <p className={`text-[11px] font-bold ${gasStatus.color} opacity-90 uppercase tracking-widest leading-relaxed`}>{gasStatus.msg}</p>
        </div>
      </div>

      {/* Rotina de Guerra Banner */}
      <div className="w-full h-24 camp-card-rich flex items-center p-5 mb-8 relative overflow-hidden group">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1614332287897-cdc485fa562d?auto=format&fit=crop&w=600&q=80"
          fallbackType="wrestlingCamp"
          className="absolute inset-0 z-0"
          overlayOpacity={0.4}
        />
        <div className="relative z-10 w-full flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="font-display font-black text-xl tracking-widest text-white uppercase mb-1">
              ROTINA DE GUERRA
            </h3>
            <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em]">
              O camp não perdoa improviso.
            </p>
          </div>
          <Activity size={28} className="text-white/30" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="camp-card p-4 group overflow-hidden relative">
          <SafeImageBackground
            imageUrl="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80"
            fallbackType="wrestlingCamp"
            className="absolute inset-0 z-0"
            overlayOpacity={0.3}
          />
          <div className="relative z-10 pointer-events-none">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wide mb-1 drop-shadow-md">WRESTLING</h4>
            <p className="text-[9px] font-bold text-[#8e9299] leading-relaxed uppercase tracking-wider drop-shadow-md">Pressão constante.</p>
          </div>
        </div>
        <div className="camp-card p-4 group overflow-hidden relative">
          <SafeImageBackground
            imageUrl="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
            fallbackType="runningCamp"
            className="absolute inset-0 z-0"
            overlayOpacity={0.3}
          />
          <div className="relative z-10 pointer-events-none">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wide mb-1 drop-shadow-md">CARDIO DE CORTE</h4>
            <p className="text-[9px] font-bold text-[#8e9299] leading-relaxed uppercase tracking-wider drop-shadow-md">Gás até a pesagem.</p>
          </div>
        </div>
        <div className="camp-card p-4 group overflow-hidden relative">
          <SafeImageBackground
            imageUrl="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80"
            fallbackType="stoneTexture"
            className="absolute inset-0 z-0"
            overlayOpacity={0.15}
          />
          <div className="camp-texture-stone opacity-50 absolute inset-0 pointer-events-none" />
          <div className="relative z-10 pointer-events-none">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wide mb-1 drop-shadow-md">FORÇA</h4>
            <p className="text-[9px] font-bold text-[#8e9299] leading-relaxed uppercase tracking-wider drop-shadow-md">Base forte.</p>
          </div>
        </div>
        <div className="camp-card p-4 group overflow-hidden relative">
          <SafeImageBackground
            imageUrl="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"
            fallbackType="mountainCamp"
            className="absolute inset-0 z-0"
            overlayOpacity={0.3}
          />
          <div className="relative z-10 pointer-events-none">
            <h4 className="font-display font-black text-white text-sm uppercase tracking-wide mb-1 drop-shadow-md">RECUPERAÇÃO</h4>
            <p className="text-[9px] font-bold text-[#8e9299] leading-relaxed uppercase tracking-wider drop-shadow-md">Voltar inteiro.</p>
          </div>
        </div>
      </div>

      {/* Today's Log */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em]">TREINOS REGISTRADOS HOJE</h3>
        </div>
        
        {sessions.length === 0 ? (
          <div className="camp-card p-8 text-center flex flex-col items-center gap-3 group">
            <div className="camp-texture-stone opacity-20" />
            <Moon size={32} className="text-[#8e9299] opacity-50 relative z-10" />
            <div className="relative z-10">
              <p className="text-white font-bold text-sm">Registre seu primeiro treino do dia.</p>
              <p className="text-[10px] text-[#8e9299] uppercase tracking-widest mt-1">O camp começa aqui.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {sessions.map((session: any) => (
              <div key={session.id} className="camp-card p-4 flex flex-col group">
                <div className={`absolute left-0 top-0 bottom-0 w-1 z-20 ${session.intensity === 'Guerra' ? 'bg-fc-crimson' : session.intensity === 'Intenso' ? 'bg-[#c9a45c]' : 'bg-white/20'}`} />
                <div className="camp-texture-carbon opacity-20" />
                
                <div className="flex justify-between items-start pl-3 w-full relative z-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-display font-black text-white text-lg uppercase tracking-widest">{session.type}</h4>
                      <span className="text-[8px] font-black uppercase tracking-widest bg-white/10 text-white px-2 py-0.5 rounded-sm">
                        {session.intensity}
                      </span>
                    </div>
                    <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">
                      {session.duration} MIN {session.rounds ? `• ${session.rounds} ROUNDS` : ''} • SENSAÇÃO: {session.feeling}
                    </p>
                    {session.notes && (
                      <p className="text-[10px] text-[#8e9299] mt-3 italic bg-[#070A0F] p-2 rounded-sm border border-white/5">
                        "{session.notes}"
                      </p>
                    )}
                  </div>
                  <button 
                    onClick={() => removeTrainingSession(today, session.id)}
                    className="text-[#8e9299] hover:text-fc-crimson transition-colors text-[10px] font-bold uppercase tracking-widest ml-4 flex-shrink-0"
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <Button onClick={() => setShowRecordModal(true)} className="w-full h-14 mt-4 text-[12px] flex items-center justify-center gap-2 text-white bg-fc-crimson hover:bg-fc-crimson/90">
          <Plus size={16} /> REGISTRAR TREINO DA ROTINA
        </Button>
      </div>

      <CardioSuggestions />

      {showRecordModal && <RecordTrainingModal onClose={() => setShowRecordModal(false)} />}
    </div>
  );
}
