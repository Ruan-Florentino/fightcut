import React, { useState } from 'react';
import { Button } from '../components/Button';
import { SafeImageBackground } from '../components/SafeImageBackground';
import { Settings, FileText, Shield, Power } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { ReportsModal } from './ReportsModal';
import { ProfileHeroCard } from './profile/ProfileHeroCard';
import { ProfileStatsGrid } from './profile/ProfileStatsGrid';
import { CampLevelProgress } from './profile/CampLevelProgress';
import { AchievementsGrid } from './profile/AchievementsGrid';
import { CampSummaryCards } from './profile/CampSummaryCards';
import { EditCampModal } from './profile/EditCampModal';
import { ArsenalDoCamp } from './profile/ArsenalDoCamp';
import { RotinaDeGuerra } from './profile/RotinaDeGuerra';

export function ProfileScreen({ onShowPro }: { onShowPro?: () => void }) {
  const { profile, resetApp, isPro } = useAppStore();
  const [showReports, setShowReports] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  if (!profile) return null;

  return (
    <div className="min-h-screen pb-24 selection:bg-fc-crimson selection:text-white relative">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1526676537331-7927c65f964d?auto=format&fit=crop&w=1200&q=80"
          fallbackType="mountainCamp"
          className="absolute inset-0"
          overlayOpacity={0.3}
        />
      </div>

      <div className="max-w-[430px] mx-auto px-4 pt-6 space-y-6 relative z-10">
        
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white leading-none">PERFIL DO CAMP</h1>
            <p className="text-[10px] text-[#8e9299] uppercase tracking-[0.2em] font-bold mt-1">
              TUDO SOB CONTROLE ATÉ A PESAGEM.
            </p>
          </div>
          <button 
            onClick={() => setShowSettings(!showSettings)}
            className="w-10 h-10 flex items-center justify-center rounded-sm bg-[#0B0F14] border border-white/10 text-[#8e9299] hover:text-white hover:border-white/30 transition-all"
          >
            <Settings size={18} />
          </button>
        </div>

        {/* SETTINGS MENU */}
        {showSettings && (
          <div className="bg-[#0B0F14] border border-white/10 p-3 rounded-sm flex flex-col gap-2 shadow-xl animate-in fade-in slide-in-from-top-2">
            <button onClick={() => { setShowEdit(true); setShowSettings(false); }} className="text-left text-xs font-bold text-white uppercase tracking-widest p-3 hover:bg-white/5 rounded-sm">
              Editar Camp
            </button>
            <button onClick={() => { onShowPro?.(); setShowSettings(false); }} className="text-left text-xs font-bold text-[#c9a45c] uppercase tracking-widest p-3 hover:bg-[#c9a45c]/10 rounded-sm">
              {isPro ? 'FightCut Pro Ativo' : 'Ativar FightCut Pro'}
            </button>
            <button 
              onClick={() => {
                if (window.confirm("Tem certeza que quer resetar seu camp? Essa ação apaga seus dados salvos neste dispositivo.")) {
                  resetApp();
                }
                setShowSettings(false);
              }} 
              className="text-left text-xs font-bold text-fc-crimson uppercase tracking-widest p-3 hover:bg-fc-crimson/10 rounded-sm flex justify-between items-center"
            >
              Resetar Camp <Power size={14} />
            </button>
          </div>
        )}

        {/* HERO CARD */}
        <ProfileHeroCard />

        {/* STATS GRID */}
        <ProfileStatsGrid />

        {/* CAMP LEVEL PROGRESS */}
        <CampLevelProgress />

        {/* ROTINA DE GUERRA */}
        <RotinaDeGuerra />

        {/* ARSENAL DO CAMP */}
        <ArsenalDoCamp />

        {/* ACHIEVEMENTS */}
        <AchievementsGrid />

        {/* CAMP SUMMARY */}
        <CampSummaryCards />

        {/* ACTIONS */}
        <div className="pt-4 space-y-3">
          <Button 
            onClick={() => setShowEdit(true)}
            className="w-full text-white bg-fc-crimson hover:bg-fc-crimson/90 rounded-sm uppercase tracking-[0.2em] text-[10px] font-black h-12 transition-colors shadow-[0_0_15px_rgba(220,20,60,0.3)]"
          >
            EDITAR CAMP
          </Button>

          {!isPro && (
            <Button 
              variant="outline" 
              className="w-full text-[#c9a45c] border border-[#c9a45c]/50 hover:bg-[#c9a45c]/10 bg-[#0B0F14] rounded-sm uppercase tracking-[0.2em] text-[10px] font-black h-12 transition-colors"
              onClick={onShowPro}
            >
              FIGHTCUT PRO
            </Button>
          )}

          <Button 
            variant="outline" 
            className="w-full text-white border border-white/20 hover:border-white bg-[#0B0F14] rounded-sm uppercase tracking-[0.2em] text-[10px] font-black h-12 transition-colors flex items-center justify-center gap-2"
            onClick={() => setShowReports(true)}
          >
            <FileText size={16} /> EXPORTAR RELATÓRIOS PDF
          </Button>
        </div>

        {/* SAFETY NOTICE */}
        <div className="bg-[#0B0F14] border border-fc-crimson/30 rounded-sm p-4 mt-6 flex items-start gap-3 relative overflow-hidden group">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay" />
          <Shield size={20} className="text-fc-crimson mt-0.5 shrink-0 relative z-10" />
          <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-wider leading-relaxed relative z-10">
            Use o FightCut como ferramenta de organização. Para cortes de peso, conte com treinador, nutricionista ou médico.
          </p>
        </div>

      </div>

      {showReports && <ReportsModal onClose={() => setShowReports(false)} />}
      {showEdit && <EditCampModal onClose={() => setShowEdit(false)} />}
    </div>
  );
}
