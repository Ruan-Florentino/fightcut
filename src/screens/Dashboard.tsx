import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { 
  CheckCircle2, 
  Circle, 
  Flame, 
  Target, 
  Droplets, 
  Zap, 
  ShieldAlert, 
  CheckSquare, 
  Square, 
  Bell, 
  ChevronRight, 
  Activity, 
  Calendar, 
  Scale, 
  Crosshair, 
  Moon, 
  Utensils, 
  Shield, 
  Mountain 
} from 'lucide-react';
import { format, differenceInDays } from 'date-fns';
import { SafeImageBackground } from '../components/SafeImageBackground';
import { Tab } from '../components/BottomNav';
import fighterBg from '../assets/images/fighter_running_dagestan_bright_1783094541466.jpg';

const WrestlingIcon = ({ size = 20, strokeWidth = 1.5, className }: any) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
    <path d="M9.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z"/>
    <path d="M11 11.5l1.5-2 1.5 2V15"/>
    <path d="M12.5 15v7"/>
    <path d="M12.5 22h-3"/>
    <path d="M12.5 22h3"/>
    <path d="M14.5 11.5c1.5 0 2.5 1 2.5 2.5V17"/>
    <path d="M9.5 11.5c-1.5 0-2.5 1-2.5 2.5V17"/>
  </svg>
);

export function Dashboard({ onNavigate, onShowPro }: { onNavigate: (tab: Tab) => void, onShowPro?: () => void }) {
  const { profile, gamification, dailyMissions, toggleMission, isPro } = useAppStore();
  const [xpToast, setXpToast] = useState<{xp: number, msg: string, perfect?: boolean} | null>(null);
  const today = format(new Date(), 'yyyy-MM-dd');
  
  const TOAST_MESSAGES = [
    "MISSÃO FECHADA.",
    "ETAPA CONCLUÍDA.",
    "DISCIPLINA REGISTRADA.",
    "AVANÇOU NO CORTE.",
    "SEM IMPROVISO HOJE."
  ];

  if (!profile) return null;

  const totalCut = profile.currentWeight - profile.targetWeight;
  const daysLeft = Math.max(0, differenceInDays(new Date(profile.weighInDate), new Date()));

  const getFocusText = () => {
    switch(profile.intensity) {
      case 'Leve': return 'Manutenção';
      case 'Moderado': return 'Ritmo constante';
      case 'Intenso': return 'Cardio de corte';
      case 'Guerra': return 'Camp de guerra';
      default: return 'Ritmo constante';
    }
  };

  const defaultMissionsList = [
    { id: `weight-${today}`, title: 'Peso em jejum', type: 'weight' as const, completed: false, xp: 15 },
    { id: `cardio-${today}`, title: 'Cardio de corte', type: 'cardio' as const, completed: false, xp: 25 },
    { id: `water-${today}`, title: 'Água do dia', type: 'water' as const, completed: false, xp: 20 },
    { id: `diet-${today}`, title: 'Dieta batida', type: 'diet' as const, completed: false, xp: 25 },
    { id: `strength-${today}`, title: 'Treino de luta', type: 'strength' as const, completed: false, xp: 25 },
    { id: `recovery-${today}`, title: 'Recuperação', type: 'recovery' as const, completed: false, xp: 25 },
  ];
  
  const missions = dailyMissions[today] || defaultMissionsList;
  const completedMissionsCount = missions.filter(m => m.completed).length;

  const handleMissionToggle = (id: string, completed: boolean, xp: number) => {
    toggleMission(today, id);
    if (!completed) {
      // If it's about to be completed (it was false)
      const willBeCompleted = completedMissionsCount + 1 === 6;
      
      if (willBeCompleted) {
        setXpToast({ xp: xp + 100, msg: "HOJE É MISSÃO, NÃO MOTIVAÇÃO.", perfect: true });
      } else {
        const msg = TOAST_MESSAGES[Math.floor(Math.random() * TOAST_MESSAGES.length)];
        setXpToast({ xp, msg });
      }
      setTimeout(() => setXpToast(null), 3000);
    }
  };

  return (
    <div className="space-y-6 pb-20 relative min-h-screen">
      {/* Background for Dashboard */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <SafeImageBackground 
          imageUrl="https://images.unsplash.com/photo-1595078475328-1ab05d41660c?auto=format&fit=crop&w=1200&q=80" 
          fallbackType="mountainCamp"
          className="absolute inset-0 opacity-30"
          grayscale={true}
        />
      </div>
      
      {/* 1. HEADER MOBILE NATIVO */}
      <div className="flex justify-between items-center pt-2 relative z-10">
        <div>
          <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white leading-none mb-1">
            BOA, {profile.name.split(' ')[0].toUpperCase()}
          </h1>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#8e9299] uppercase">
            PESAGEM EM <span className="text-fc-crimson font-black">{daysLeft}</span> DIAS
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="camp-card border-fc-crimson/50 bg-fc-crimson/10 rounded-sm px-3 py-1.5 flex items-center gap-1.5 shadow-[0_0_15px_rgba(217,4,41,0.3)]">
            <Flame size={12} className="text-fc-crimson animate-pulse" />
            <span className="text-[9px] font-black tracking-[0.15em] uppercase text-white">CAMP ATIVO</span>
          </div>
          <button className="relative p-2 camp-card hover:bg-white/5 transition-colors">
            <div className="camp-texture-carbon" />
            <Bell size={18} className="text-[#8e9299] relative z-10" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-fc-crimson rounded-full border border-[#070A0F] shadow-[0_0_8px_#d90429] z-10"></span>
          </button>
        </div>
      </div>

      {/* 2. CARD HERO PRINCIPAL DO APP */}
      <div className="camp-card-rich min-h-[380px] flex flex-col justify-between p-0 overflow-hidden relative group">
        {/* Background Image & Fine Fade Overlays */}
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80"
          fallbackType="runningCamp"
          className="absolute inset-0 z-0"
          overlayOpacity={0.5}
        />

        {/* Content Container */}
        <div className="relative z-10 p-6 pr-14 flex-1 flex flex-col justify-between">
          
          {/* Top Badge */}
          <div className="mb-6">
            <div className="bg-black/60 border border-fc-crimson px-3 py-1 rounded-sm max-w-max flex items-center gap-1.5 backdrop-blur-sm">
              <Activity size={12} className="text-fc-crimson" />
              <span className="text-[9px] font-black tracking-[0.15em] uppercase text-white">OBJETIVO: {profile.targetWeight}KG</span>
            </div>
          </div>

          {/* Core Metrics */}
          <div className="space-y-4">
            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8e9299]">PESO-ALVO</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-6xl font-display font-black tracking-tighter leading-none text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
                  {profile.targetWeight || 98}
                </span>
                <span className="text-lg font-bold text-[#8e9299] uppercase tracking-wider">KG</span>
              </div>
            </div>

            <div>
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-[#8e9299]">RESTANTES</p>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-display font-black text-fc-crimson leading-none drop-shadow-[0_2px_8px_rgba(217,4,41,0.25)]">
                  -{totalCut.toFixed(1)}
                </span>
                <span className="text-sm font-bold text-fc-crimson uppercase tracking-wider">kg</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <Calendar size={13} className="text-fc-crimson" />
              <div>
                <p className="text-[8.5px] font-bold uppercase tracking-widest text-[#8e9299] leading-none mb-1">PESAGEM EM</p>
                <p className="text-[13px] font-display font-black text-white leading-none">
                  <span className="text-fc-crimson">{daysLeft}</span> dias
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Activity size={13} className="text-fc-crimson" />
              <div>
                <p className="text-[8.5px] font-bold uppercase tracking-widest text-[#8e9299] leading-none mb-1">FOCO</p>
                <p className="text-white text-[12px] font-bold uppercase tracking-widest">{getFocusText()}</p>
              </div>
            </div>
          </div>

          {/* Bottom Button inside Content Container */}
          <button 
            onClick={() => window.scrollTo({ top: 400, behavior: 'smooth' })} 
            className="w-full h-12 bg-fc-crimson hover:bg-fc-crimson-dark border border-white/10 text-white font-black tracking-[0.25em] text-[10.5px] uppercase flex items-center justify-between px-5 shadow-[0_6px_30px_rgba(217,4,41,0.4)] active:scale-[0.98] transition-all rounded-sm relative overflow-hidden group mt-6"
          >
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0px, #000 2px, transparent 2px, transparent 8px)' }} />
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_white] animate-pulse" />
              <span>COMEÇAR MISSÃO DO DIA</span>
            </div>
            <ChevronRight size={16} className="text-white relative z-10" />
          </button>
        </div>

        {/* Right Side Vertical Strip Banner */}
        <div className="absolute top-0 right-0 bottom-0 w-11 bg-[#070A0F]/80 border-l border-white/5 flex flex-col items-center justify-between py-6 z-10 backdrop-blur-sm">
          <Mountain size={14} className="text-[#8e9299]" />
          <div className="flex flex-col items-center justify-center gap-8 py-2 my-auto">
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8e9299]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>VITÓRIA</span>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8e9299]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>HONRA</span>
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-[#8e9299]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>DISCIPLINA</span>
          </div>
          <Shield size={14} className="text-[#8e9299]" />
        </div>
      </div>

      {/* NOVO BANNER: CAMP NAS MONTANHAS */}
      <div className="w-full h-24 camp-card-rich flex items-center p-5 mb-8 relative overflow-hidden group">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1595078475328-1ab05d41660c?auto=format&fit=crop&w=600&q=80"
          fallbackType="mountainCamp"
          className="absolute inset-0"
          overlayOpacity={0.4}
        />
        <div className="relative z-10 w-full flex items-center justify-between">
          <div className="flex flex-col">
            <h3 className="font-display font-black text-xl tracking-widest text-white uppercase mb-1">
              CAMP NAS MONTANHAS
            </h3>
            <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em]">
              Frio na mente. Disciplina no corpo.
            </p>
          </div>
          <Mountain size={28} className="text-white/30" />
        </div>
      </div>

      {/* 3. MISSÃO DO DIA */}
      <div>
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-white mb-1">MISSÃO DO DIA</p>
            <p className="text-[9px] font-bold uppercase tracking-widest text-[#8e9299]">HOJE É MISSÃO, NÃO MOTIVAÇÃO.</p>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#8e9299]">
            {completedMissionsCount}/6
          </p>
        </div>
        
        {/* 4+2 Grid/Flex wrapping matching reference beautifully */}
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-6 px-1">
          {missions.map((mission, index) => {
            let Icon = Activity;
            if (mission.type === 'weight') Icon = Scale;
            if (mission.type === 'cardio') Icon = Activity;
            if (mission.type === 'water') Icon = Droplets;
            if (mission.type === 'diet') Icon = Utensils;
            if (mission.type === 'strength') Icon = WrestlingIcon;
            if (mission.type === 'recovery') Icon = Moon;

            return (
              <div 
                key={mission.id}
                onClick={() => handleMissionToggle(mission.id, mission.completed, mission.xp)}
                className="flex flex-col items-center cursor-pointer group w-[22%] relative"
              >
                {/* Outer Circle Container */}
                <div className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all overflow-hidden ${mission.completed ? 'bg-fc-crimson/10 border border-fc-crimson text-fc-crimson shadow-[0_0_15px_rgba(217,4,41,0.25)]' : 'border border-[#8e9299]/30 bg-[#0B0F14] text-[#8e9299] group-hover:border-white/30 group-hover:text-white shadow-[0_4px_15px_rgba(0,0,0,0.5)]'}`}>
                  {!mission.completed && <div className="camp-texture-stone" />}
                  {/* Fine red arc indicator on top */}
                  {mission.completed ? (
                    <span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-5 h-[3px] bg-fc-crimson rounded-full shadow-[0_0_8px_#d90429] z-20" />
                  ) : (
                    <span className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-5 h-[3px] bg-white/10 rounded-full group-hover:bg-fc-crimson/40 transition-colors z-20" />
                  )}
                  <Icon size={21} strokeWidth={mission.completed ? 2 : 1.5} className={`relative z-10 ${mission.completed ? 'opacity-100 text-fc-crimson' : 'opacity-75'}`} />
                </div>
                {/* Caption text */}
                <p className={`text-[7.5px] font-black uppercase tracking-wider text-center mt-3 leading-tight ${mission.completed ? 'text-white' : 'text-[#8e9299]'}`}>
                  {mission.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. GÁS DO CAMP E STATUS */}
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#8e9299] mb-4">GÁS E PERFORMANCE</p>
        
        <div className="space-y-3">
          {/* Camp Gas Status Card */}
          {(() => {
            const { metabolism, trainingHistory, dietHistory } = useAppStore();
            const todayTraining = trainingHistory[today] || { sessions: [] };
            const todayDiet = dietHistory[today];
            
            const deficit = metabolism?.deficit || 0;
            const isAggressiveDeficit = deficit > 500;
            const sessions = Array.isArray(todayTraining.sessions) ? todayTraining.sessions : [];
            const hasIntenseTraining = sessions.some((s: any) => s.intensity === 'Intenso' || s.intensity === 'Guerra');
            const lowCalories = todayDiet && metabolism && todayDiet.caloriesConsumed < metabolism.bmr && todayDiet.caloriesConsumed > 0;

            let gasStatus = { title: 'GÁS PRESERVADO', color: 'text-[#c9a45c]', bg: 'bg-[#c9a45c]/10 border-[#c9a45c]/30', msg: 'Controle bom. Corte sem matar o rendimento.', icon: CheckCircle2 };
            
            if (isAggressiveDeficit) {
              gasStatus = { title: 'RISCO DE PERFORMANCE', color: 'text-fc-crimson', bg: 'bg-fc-crimson/10 border-fc-crimson/30', msg: 'Déficit acima do recomendado. Performance pode cair.', icon: ShieldAlert };
            } else if (hasIntenseTraining && lowCalories) {
              gasStatus = { title: 'ATENÇÃO AO GÁS', color: 'text-fc-crimson', bg: 'bg-fc-crimson/10 border-fc-crimson/30', msg: 'Treino pesado com baixa ingestão hoje. Cuidado.', icon: ShieldAlert };
            }

            return (
              <div className={`p-4 rounded-sm border ${gasStatus.bg} flex items-start gap-4 relative overflow-hidden`}>
                <div className="camp-texture-stone opacity-30" />
                <gasStatus.icon size={24} className={`${gasStatus.color} flex-shrink-0 mt-1 relative z-10`} />
                <div className="relative z-10">
                  <h4 className={`font-display font-black text-lg uppercase tracking-widest ${gasStatus.color} mb-1`}>{gasStatus.title}</h4>
                  <p className={`text-[11px] font-bold ${gasStatus.color} opacity-90 uppercase tracking-widest leading-relaxed`}>{gasStatus.msg}</p>
                </div>
              </div>
            );
          })()}

          <div className="grid grid-cols-2 gap-3">
            {/* Card 1 - FOCO */}
            <div className="camp-card p-4 group hover:border-white/20 transition-all overflow-hidden relative">
              <SafeImageBackground
                imageUrl="https://images.unsplash.com/photo-1526676537331-7927c65f964d?auto=format&fit=crop&w=300&q=80"
                fallbackType="runningCamp"
                className="absolute inset-0"
                overlayOpacity={0.15}
              />
              <div className="camp-texture-carbon opacity-50 absolute inset-0 z-0 pointer-events-none" />
              <div className="absolute -right-3 -bottom-3 opacity-[0.04] group-hover:opacity-[0.09] transition-opacity z-0 pointer-events-none">
                <Crosshair size={68} className="text-white" />
              </div>
              <div className="flex items-center gap-1.5 mb-2 relative z-10">
                <Crosshair size={12} className="text-fc-crimson" />
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-fc-crimson">FOCO</p>
              </div>
              <p className="text-[12px] font-black text-white relative z-10 uppercase tracking-wide drop-shadow-md">{getFocusText()}</p>
            </div>

            {/* Card 2 - ATITUDE */}
            <div className="camp-card p-4 group hover:border-white/20 transition-all overflow-hidden relative">
              <SafeImageBackground
                imageUrl="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=300&q=80"
                fallbackType="wrestlingCamp"
                className="absolute inset-0"
                overlayOpacity={0.15}
              />
              <div className="camp-texture-carbon opacity-50 absolute inset-0 z-0 pointer-events-none" />
              <div className="absolute -right-3 -bottom-3 opacity-[0.04] group-hover:opacity-[0.09] transition-opacity z-0 pointer-events-none">
                <ShieldAlert size={68} className="text-white" />
              </div>
              <div className="flex items-center gap-1.5 mb-2 relative z-10">
                <ShieldAlert size={12} className="text-fc-crimson" />
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-fc-crimson">ATITUDE</p>
              </div>
              <p className="text-[12px] font-black text-white relative z-10 uppercase tracking-wide drop-shadow-md">Sem improviso</p>
            </div>

            {/* Card 3 - PRAZO */}
            <div className="camp-card p-4 group hover:border-white/20 transition-all overflow-hidden relative">
              <SafeImageBackground
                imageUrl="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=300&q=80"
                fallbackType="mountainCamp"
                className="absolute inset-0"
                overlayOpacity={0.15}
              />
              <div className="camp-texture-carbon opacity-50 absolute inset-0 z-0 pointer-events-none" />
              <div className="absolute -right-3 -bottom-3 opacity-[0.04] group-hover:opacity-[0.09] transition-opacity z-0 pointer-events-none">
                <Calendar size={68} className="text-white" />
              </div>
              <div className="flex items-center gap-1.5 mb-2 relative z-10">
                <Calendar size={12} className="text-fc-crimson" />
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-fc-crimson">PRAZO</p>
              </div>
              <p className="text-[12px] font-black text-white relative z-10 uppercase tracking-wide drop-shadow-md">
                Pesagem em <span className="text-fc-crimson">{daysLeft}</span> dias
              </p>
            </div>

            {/* Card 4 - CORTE */}
            <div className="camp-card p-4 group hover:border-white/20 transition-all overflow-hidden relative">
              <SafeImageBackground
                imageUrl="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=300&q=80"
                fallbackType="dietCamp"
                className="absolute inset-0"
                overlayOpacity={0.15}
              />
              <div className="camp-texture-carbon opacity-50 absolute inset-0 z-0 pointer-events-none" />
              <div className="absolute -right-3 -bottom-3 opacity-[0.04] group-hover:opacity-[0.09] transition-opacity z-0 pointer-events-none">
                <Scale size={68} className="text-white" />
              </div>
              <div className="flex items-center gap-1.5 mb-2 relative z-10">
                <Scale size={12} className="text-fc-crimson" />
                <p className="text-[9px] font-black uppercase tracking-[0.15em] text-fc-crimson">CORTE</p>
              </div>
              <p className="text-[12px] font-black text-white relative z-10 uppercase tracking-wide drop-shadow-md">
                <span className="text-fc-crimson">-{totalCut.toFixed(1)} kg</span> restantes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* XP Toast */}
      {xpToast !== null && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-200 pointer-events-none">
          <div className={`bg-[#070A0F] border ${xpToast.perfect ? 'border-[#c9a45c]' : 'border-white/10'} text-white px-5 py-3 shadow-2xl flex items-center gap-4 w-max rounded-sm backdrop-blur-md`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${xpToast.perfect ? 'bg-[#c9a45c]/20 border-[#c9a45c]' : 'bg-fc-crimson/20 border-fc-crimson/50'}`}>
              <Flame size={14} className={`${xpToast.perfect ? 'text-[#c9a45c]' : 'text-fc-crimson'} animate-pulse`} />
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-black text-sm uppercase tracking-widest leading-none mb-0.5 ${xpToast.perfect ? 'text-[#c9a45c]' : 'text-white'}`}>
                +{xpToast.xp} XP {xpToast.perfect ? '(PERFEITO)' : ''}
              </span>
              <span className="font-bold text-[8px] uppercase tracking-widest leading-none text-[#8e9299] mt-1">{xpToast.msg}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

