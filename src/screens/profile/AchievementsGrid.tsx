import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Shield, Flame, Activity, Target, Scale, Trophy, CheckSquare, Swords, Timer, Calendar } from 'lucide-react';

export function AchievementsGrid() {
  const { gamification, checkIns, trainingHistory, dietHistory } = useAppStore();

  // Rules
  const hasFirstCheckin = Object.keys(checkIns).length > 0 || gamification.totalMissionsCompleted > 0;
  const has7DaysStreak = gamification.streak >= 7;
  
  // Checking if cardio is done at least once
  let hasCardio = false;
  let hasWrestling = false;
  let totalRounds = 0;
  
  Object.values(trainingHistory).forEach(day => {
    day.sessions.forEach(s => {
      if (s.type === 'Cardio' || s.cardioType) hasCardio = true;
      if (s.type === 'Wrestling' || s.type === 'Jiu-jitsu' || s.type === 'No-gi' || s.type === 'Sambo') hasWrestling = true;
      if (s.rounds) totalRounds += s.rounds;
    });
  });

  // Checking if diet was hit (simple heuristic: has at least one meal)
  let hasDietHit = false;
  Object.values(dietHistory).forEach(day => {
    if (day.meals.length > 0) hasDietHit = true;
  });

  const hasWeightLogged = Object.keys(checkIns).length > 0;
  const hasPerfectMission = gamification.perfectDays > 0;
  const hasWeekNoImprov = gamification.perfectDays >= 7; // simplified rule

  const achievements = [
    { id: 'first_checkin', name: 'Primeiro check-in', icon: Shield, active: hasFirstCheckin },
    { id: '7_days', name: '7 dias de sequência', icon: Flame, active: has7DaysStreak },
    { id: 'cardio_done', name: 'Cardio concluído', icon: Activity, active: hasCardio },
    { id: 'diet_hit', name: 'Dieta batida', icon: Target, active: hasDietHit },
    { id: 'weight_logged', name: 'Peso registrado', icon: Scale, active: hasWeightLogged },
    { id: 'perfect_mission', name: 'Missão perfeita', icon: Trophy, active: hasPerfectMission },
    { id: 'week_no_improv', name: 'Sem improviso', icon: CheckSquare, active: hasWeekNoImprov },
    { id: 'wrestling', name: 'Grappling Registrado', icon: Swords, active: hasWrestling },
    { id: '10_rounds', name: '10 Rounds no Camp', icon: Timer, active: totalRounds >= 10 },
    { id: '30_days', name: '30 Dias de Camp', icon: Calendar, active: gamification.streak >= 30 },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8e9299]">CONQUISTAS DE GUERRA</h3>
      <div className="grid grid-cols-3 gap-2">
        {achievements.map((ach) => {
          const Icon = ach.icon;
          return (
            <div 
              key={ach.id}
              className={`camp-card aspect-square border flex flex-col items-center justify-center p-2 text-center group ${
                ach.active 
                  ? 'border-[#c9a45c]/30 shadow-[0_0_10px_rgba(201,164,92,0.1)]' 
                  : 'border-transparent opacity-50 grayscale'
              }`}
            >
              <div className="camp-texture-stone opacity-30" />
              <Icon size={20} className={`relative z-10 ${ach.active ? 'text-[#c9a45c] mb-2 drop-shadow-[0_0_5px_rgba(201,164,92,0.5)]' : 'text-[#8e9299] mb-2'}`} strokeWidth={1.5} />
              <span className={`relative z-10 text-[8px] font-bold uppercase tracking-[0.1em] leading-tight ${ach.active ? 'text-[#c9a45c]' : 'text-[#8e9299]/50'}`}>
                {ach.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
