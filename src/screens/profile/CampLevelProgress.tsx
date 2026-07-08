import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Shield } from 'lucide-react';

const RANKS = [
  { name: 'Iniciante de camp', xp: 0 },
  { name: 'Disciplina ativa', xp: 250 },
  { name: 'Lutador nato', xp: 750 },
  { name: 'Peso de luta', xp: 1500 },
  { name: 'Camp de guerra', xp: 3000 },
  { name: 'Pronto pra pesagem', xp: 5000 },
];

export function CampLevelProgress() {
  const { gamification } = useAppStore();
  const currentXp = gamification.xp;

  // Find current rank index
  let currentRankIndex = 0;
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (currentXp >= RANKS[i].xp) {
      currentRankIndex = i;
      break;
    }
  }

  const currentRank = RANKS[currentRankIndex];
  const nextRank = currentRankIndex < RANKS.length - 1 ? RANKS[currentRankIndex + 1] : null;

  let progressPercent = 100;
  if (nextRank) {
    const xpRange = nextRank.xp - currentRank.xp;
    const xpGainedInCurrentRank = currentXp - currentRank.xp;
    progressPercent = Math.min(100, Math.max(0, (xpGainedInCurrentRank / xpRange) * 100));
  }

  return (
    <div className="camp-card p-5 space-y-4 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center grayscale mix-blend-luminosity opacity-20"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80")' }}
      />
      <div className="fog-overlay opacity-80" />
      
      <div className="flex justify-between items-end relative z-10">
        <div className="flex items-center gap-3">
          <Shield size={24} className="text-[#c9a45c]" />
          <div>
            <h3 className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em] mb-1">NÍVEL DO CAMP</h3>
            <div className="text-sm font-black text-white uppercase tracking-widest">{currentRank.name}</div>
          </div>
        </div>
        {nextRank && (
          <div className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.1em] text-right">
            <span className="text-white">{currentXp}</span> / {nextRank.xp} XP<br/>
            até {nextRank.name}
          </div>
        )}
      </div>

      <div className="relative h-2 bg-[#070A0F] border border-white/5 rounded-full overflow-hidden z-10">
        <div 
          className="absolute top-0 left-0 h-full bg-fc-crimson shadow-[0_0_10px_rgba(220,20,60,0.5)] transition-all duration-1000 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="flex justify-between mt-2 relative z-10">
        {RANKS.map((rank, idx) => {
          const isPassed = currentXp >= rank.xp;
          const isCurrent = idx === currentRankIndex;
          
          let markerColor = 'bg-[#2C333A]';
          if (isPassed && !isCurrent) markerColor = 'bg-[#c9a45c] shadow-[0_0_5px_rgba(201,164,92,0.8)]';
          if (isCurrent) markerColor = 'bg-fc-crimson shadow-[0_0_8px_rgba(220,20,60,0.8)]';

          return (
            <div key={rank.xp} className="flex flex-col items-center relative group">
              <div className={`w-2 h-2 rounded-full ${markerColor} mb-1 transition-all`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
