import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { CheckSquare, Zap, Target, Activity, Swords, Calendar } from 'lucide-react';
import { differenceInDays, parseISO } from 'date-fns';

export function CampSummaryCards() {
  const { gamification, profile } = useAppStore();

  if (!profile) return null;

  let daysToWeighIn = 0;
  if (profile.weighInDate) {
    daysToWeighIn = differenceInDays(parseISO(profile.weighInDate), new Date());
  }

  const getFocusByIntensity = (intensity: string) => {
    switch (intensity) {
      case 'Leve': return 'Manutenção';
      case 'Moderado': return 'Ritmo constante';
      case 'Intenso': return 'Cardio de corte';
      case 'Guerra': return 'Camp de guerra';
      default: return 'Focado';
    }
  };

  const stats = [
    { label: 'Missões Concluídas', value: gamification.totalMissionsCompleted, icon: CheckSquare },
    { label: 'Intensidade', value: profile.intensity, icon: Zap },
    { label: 'Foco Atual', value: getFocusByIntensity(profile.intensity), icon: Target },
    { label: 'Cardios / Semana', value: profile.cardiosPerWeek, icon: Activity },
    { label: 'Treinos / Semana', value: profile.fightTrainingsPerWeek, icon: Swords },
    { label: 'Dias p/ Pesagem', value: daysToWeighIn >= 0 ? daysToWeighIn : 0, icon: Calendar },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#8e9299]">RESUMO DO CAMP</h3>
      <div className="grid grid-cols-2 gap-2">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="camp-card p-3 flex items-center gap-3 group">
              <div className="camp-texture-carbon opacity-20" />
              <div className="bg-[#070A0F]/50 p-2 rounded-sm border border-white/5 relative z-10 backdrop-blur-sm">
                <Icon size={14} className="text-fc-crimson" />
              </div>
              <div className="relative z-10">
                <div className="text-[11px] font-black text-white uppercase tracking-wider leading-none mb-1">
                  {stat.value}
                </div>
                <div className="text-[8px] font-bold text-[#8e9299] uppercase tracking-[0.1em] leading-tight">
                  {stat.label}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
