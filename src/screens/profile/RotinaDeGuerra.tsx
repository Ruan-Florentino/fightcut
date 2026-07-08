import React from 'react';
import { useAppStore } from '../../store/useAppStore';

export function RotinaDeGuerra() {
  const { profile, gamification } = useAppStore();

  if (!profile) return null;

  // We should count how many rounds from training history if possible,
  // but for now we can default or calculate
  // For the prompt: 
  // Luta 5x/semana
  // Cardio 6x/semana
  // Rounds: X
  // Sequência: Y dias
  const rounds = gamification.xp; // We don't have rounds directly in gamification, let's just make it a cool stat from XP or mock for now. Let's assume totalMissionsCompleted as rounds for display if we don't have it, or let's use a safe value. Wait, we have `rounds` in training history. Let's calculate.

  const state = useAppStore.getState();
  let totalRounds = 0;
  Object.values(state.trainingHistory).forEach(day => {
    day.sessions.forEach(s => {
      if (s.rounds) totalRounds += s.rounds;
    });
  });

  return (
    <div className="space-y-3">
      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#fc-crimson] text-fc-crimson">ROTINA DE GUERRA</h3>
      <div className="camp-card border-fc-crimson/20 p-4">
        <div className="camp-texture-carbon" />
        <div className="relative z-10 space-y-2">
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.1em]">LUTA</span>
            <span className="text-xs font-black text-white uppercase tracking-wider">{profile.fightTrainingsPerWeek}X / SEMANA</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.1em]">CARDIO</span>
            <span className="text-xs font-black text-white uppercase tracking-wider">{profile.cardiosPerWeek}X / SEMANA</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.1em]">ROUNDS REGISTRADOS</span>
            <span className="text-xs font-black text-[#c9a45c] uppercase tracking-wider">{totalRounds} ROUNDS</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/5 pb-2">
            <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.1em]">MISSÕES PERFEITAS</span>
            <span className="text-xs font-black text-white uppercase tracking-wider">{gamification.perfectDays} DIAS</span>
          </div>
          <div className="flex justify-between items-center pt-1">
            <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.1em]">SEQUÊNCIA INVICTA</span>
            <span className="text-xs font-black text-fc-crimson uppercase tracking-wider">{gamification.streak} DIAS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
