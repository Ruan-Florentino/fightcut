import React from 'react';
import { Target, Hexagon, Flame, Activity } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function ProfileStatsGrid() {
  const { profile, gamification } = useAppStore();

  if (!profile) return null;

  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="camp-card p-4 group">
        <div className="camp-texture-carbon opacity-20" />
        <Activity size={18} className="text-fc-crimson mb-2 relative z-10" />
        <div className="relative z-10">
          <div className="text-2xl font-display font-black text-white leading-none tracking-tight">
            {profile.currentWeight || '--'} <span className="text-[10px] text-[#8e9299]">KG</span>
          </div>
          <div className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.2em] mt-1">PESO ATUAL</div>
        </div>
      </div>

      <div className="camp-card p-4 group">
        <div className="camp-texture-carbon opacity-20" />
        <Target size={18} className="text-fc-crimson mb-2 relative z-10" />
        <div className="relative z-10">
          <div className="text-2xl font-display font-black text-white leading-none tracking-tight">
            {profile.targetWeight || '--'} <span className="text-[10px] text-[#8e9299]">KG</span>
          </div>
          <div className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.2em] mt-1">PESO ALVO</div>
        </div>
      </div>

      <div className="camp-card p-4 group">
        <div className="camp-texture-carbon opacity-20" />
        <Hexagon size={18} className="text-fc-crimson mb-2 relative z-10" />
        <div className="relative z-10">
          <div className="text-2xl font-display font-black text-white leading-none tracking-tight">
            {gamification.xp}
          </div>
          <div className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.2em] mt-1">XP TOTAL</div>
        </div>
      </div>

      <div className="camp-card p-4 group">
        <div className="camp-texture-carbon opacity-20" />
        <Flame size={18} className="text-fc-crimson mb-2 relative z-10" />
        <div className="relative z-10">
          <div className="text-2xl font-display font-black text-white leading-none tracking-tight">
            {gamification.streak} <span className="text-[10px] text-[#8e9299]">DIAS</span>
          </div>
          <div className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.2em] mt-1">SEQUÊNCIA</div>
        </div>
      </div>
    </div>
  );
}
