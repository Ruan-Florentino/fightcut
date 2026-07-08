import React from 'react';
import { differenceInDays, parseISO } from 'date-fns';
import { SafeImageBackground } from '../../components/SafeImageBackground';
import { useAppStore } from '../../store/useAppStore';
import fighterBg from '../../assets/images/dagestan_mountain_fighter_camp_1783175610686.jpg';

export function ProfileHeroCard() {
  const { profile, isPro, gamification } = useAppStore();

  if (!profile) return null;

  const getRankName = (xp: number) => {
    if (xp < 250) return 'INICIANTE DE CAMP';
    if (xp < 750) return 'DISCIPLINA ATIVA';
    if (xp < 1500) return 'LUTADOR NATO';
    if (xp < 3000) return 'PESO DE LUTA';
    if (xp < 5000) return 'CAMP DE GUERRA';
    return 'PRONTO PRA PESAGEM';
  };

  const rank = getRankName(gamification.xp);
  
  let daysToWeighIn = 0;
  if (profile.weighInDate) {
    daysToWeighIn = differenceInDays(parseISO(profile.weighInDate), new Date());
  }

  return (
    <div className="relative w-full h-72 rounded-sm overflow-hidden border border-white/10 group shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
      {/* Background Image & Overlay */}
      <SafeImageBackground
        imageUrl="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80"
        fallbackType="profileCamp"
        className="absolute inset-0 z-0"
        overlayOpacity={0.5}
      />
      
      {/* Content */}
      <div className="absolute inset-0 p-5 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-fc-crimson/20 border border-fc-crimson/50 rounded-sm shadow-[0_0_10px_rgba(220,20,60,0.3)] backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-fc-crimson animate-pulse" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white">CAMP ATIVO</span>
          </div>

          {isPro && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#c9a45c]/20 border border-[#c9a45c]/50 rounded-sm shadow-[0_0_10px_rgba(201,164,92,0.2)] backdrop-blur-sm">
              <span className="text-[9px] font-black uppercase tracking-widest text-[#c9a45c]">PRO</span>
            </div>
          )}
        </div>

        <div>
          <div className="text-[10px] font-bold text-[#c9a45c] uppercase tracking-[0.2em] mb-1">
            {rank}
          </div>
          <h2 className="text-3xl font-display font-black text-white uppercase tracking-tight leading-none mb-2">
            {profile.name || 'LUTADOR'}
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold text-white bg-white/10 px-2 py-1 rounded-sm uppercase tracking-widest backdrop-blur-sm">
              {profile.sport || 'MMA'}
            </span>
            <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">
              PESAGEM EM <span className="text-fc-crimson">{daysToWeighIn >= 0 ? daysToWeighIn : 0} DIAS</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
