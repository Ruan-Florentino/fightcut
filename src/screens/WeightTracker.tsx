import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { format, subDays, differenceInDays } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingDown, ShieldAlert, Scale } from 'lucide-react';
import { SafeImageBackground } from '../components/SafeImageBackground';

export function WeightTracker() {
  const { profile, checkIns, updateWeight } = useAppStore();
  const [weightInput, setWeightInput] = useState('');
  
  if (!profile) return null;

  const today = format(new Date(), 'yyyy-MM-dd');
  const todayWeight = checkIns[today]?.weight;

  const handleSave = () => {
    if (weightInput) {
      updateWeight(today, Number(weightInput));
      setWeightInput('');
    }
  };

  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const d = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd');
    const w = checkIns[d]?.weight;
    return {
      date: format(subDays(new Date(), 6 - i), 'dd/MM'),
      weight: w || profile.currentWeight - (i * 0.1)
    };
  });

  const lowestWeight = Math.min(...chartData.map(d => d.weight));
  const daysPassed = differenceInDays(new Date(), new Date(profile.startDate));
  const daysLeft = Math.max(0, differenceInDays(new Date(profile.weighInDate), new Date()));
  const totalCutLeft = Math.max(0, lowestWeight - profile.targetWeight);
  const weeklyAvgNeeded = daysLeft > 0 ? (totalCutLeft / (daysLeft / 7)) : 0;

  return (
    <div className="space-y-6 pb-20 relative min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
          fallbackType="wrestlingCamp"
          className="absolute inset-0"
          overlayOpacity={0.3}
        />
      </div>

      <div className="flex items-center justify-between pb-2 border-b border-white/5 relative z-10">
        <div>
          <h1 className="text-3xl font-display font-black uppercase tracking-tight text-white leading-none">BALANÇA DO CAMP</h1>
          <p className="text-[10px] text-[#8e9299] uppercase tracking-[0.2em] font-bold mt-1">
            A BALANÇA COBRA DISCIPLINA.
          </p>
        </div>
        <div className="w-10 h-10 camp-card flex items-center justify-center rounded-sm">
          <div className="camp-texture-carbon" />
          <Scale size={20} className="text-fc-crimson relative z-10" />
        </div>
      </div>

      {/* Visual Banner */}
      <div className="w-full h-32 camp-card-rich flex items-end p-5 relative overflow-hidden group">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=600&q=80"
          fallbackType="dietCamp"
          className="absolute inset-0"
          overlayOpacity={0.5}
        />
        <div className="relative z-10 w-full">
          <h3 className="font-display font-black text-xl tracking-widest text-white uppercase mb-1 drop-shadow-md">
            CONTROLE TOTAL
          </h3>
          <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em] drop-shadow-md">
            Atleta em corte não falha na balança.
          </p>
        </div>
      </div>

      {/* Registo Card */}
      <div className="camp-card p-6 relative overflow-hidden group">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80"
          fallbackType="wrestlingCamp"
          className="absolute inset-0 z-0"
          overlayOpacity={0.3}
        />
        <div className="absolute top-0 right-0 w-2 h-full bg-fc-crimson z-20" />
        <div className="camp-texture-stone opacity-80" />
        
        <h3 className="font-bold text-[9px] text-[#8e9299] uppercase tracking-[0.2em] mb-4 relative z-10">REGISTRO DE HOJE</h3>
        {todayWeight ? (
          <div className="flex flex-col gap-2 relative z-10">
            <div className="flex items-end gap-2">
              <div className="text-7xl font-display font-black text-white leading-none tracking-tighter">{todayWeight}</div>
              <div className="text-xl font-bold text-[#8e9299] uppercase tracking-wider mb-2">KG</div>
            </div>
            <div className="text-[10px] font-bold text-fc-crimson flex items-center gap-1.5 uppercase tracking-widest mt-1">
              <TrendingDown size={14} strokeWidth={2.5} /> {profile.currentWeight > todayWeight ? 'Em queda' : 'Estável'}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 relative z-10">
            <input 
              type="number"
              value={weightInput}
              onChange={e => setWeightInput(e.target.value)}
              className="w-full bg-transparent border-b-2 border-white/20 pb-2 text-white text-5xl font-display font-black focus:outline-none focus:border-fc-crimson transition-colors rounded-none placeholder:text-white/10"
              placeholder="00.0"
              step="0.1"
            />
            <Button onClick={handleSave} disabled={!weightInput} className="w-full h-12 bg-fc-crimson hover:bg-fc-crimson-dark text-white border-none font-black text-[11px] uppercase tracking-[0.2em] rounded-sm shadow-[0_0_15px_rgba(220,20,60,0.3)] group overflow-hidden relative">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0px, #000 2px, transparent 2px, transparent 8px)' }} />
              <span className="relative z-10">REGISTRAR PESO</span>
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="camp-card p-4 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] font-bold text-[#8e9299] uppercase tracking-[0.15em] mb-1 relative z-10">ALVO</div>
          <div className="text-2xl font-display font-black text-white relative z-10">{profile.targetWeight} <span className="text-xs text-[#8e9299]">KG</span></div>
        </div>
        <div className="camp-card border-fc-crimson/30 p-4 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] font-bold text-[#8e9299] uppercase tracking-[0.15em] mb-1 relative z-10">RESTANTE</div>
          <div className="text-2xl font-display font-black text-fc-crimson relative z-10">-{totalCutLeft.toFixed(1)} <span className="text-xs">KG</span></div>
        </div>
        <div className="camp-card p-4 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] font-bold text-[#8e9299] uppercase tracking-[0.15em] mb-1 relative z-10">PRAZO</div>
          <div className="text-xl font-display font-black text-white relative z-10">{daysLeft} DIAS</div>
        </div>
        <div className="camp-card p-4 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] font-bold text-[#8e9299] uppercase tracking-[0.15em] mb-1 relative z-10">MÉDIA POR SEMANA</div>
          <div className="text-xl font-display font-black text-white relative z-10">-{weeklyAvgNeeded.toFixed(1)} <span className="text-xs text-[#8e9299]">KG</span></div>
        </div>
      </div>

      {/* Chart */}
      <div className="camp-card p-5 h-[280px] flex flex-col group">
        <div className="camp-texture-stone" />
        <div className="mb-4 relative z-10">
          <h3 className="font-display font-black text-lg uppercase tracking-wider text-white">EVOLUÇÃO DO CORTE</h3>
        </div>
        
        {Object.keys(checkIns).length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center relative z-10 p-4 text-center">
            <Scale size={48} className="text-white/10 mb-4" />
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8e9299]">NENHUM PESO REGISTRADO</p>
            <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-white/40 mt-1">O camp começa no primeiro check-in.</p>
          </div>
        ) : (
          <div className="flex-1 -ml-6 mt-2 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <XAxis dataKey="date" stroke="#555" fontSize={10} tickLine={false} axisLine={false} fontFamily="Inter" fontWeight="bold" />
                <YAxis domain={['dataMin - 1', 'dataMax + 1']} stroke="#555" fontSize={10} tickLine={false} axisLine={false} fontFamily="Inter" fontWeight="bold" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#070A0F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '2px', fontFamily: 'Oswald', textTransform: 'uppercase' }}
                  itemStyle={{ color: '#B91C1C', fontWeight: '900', fontSize: '18px' }}
                  labelStyle={{ color: '#8e9299', fontSize: '10px', fontWeight: 'bold' }}
                />
                <ReferenceLine y={profile.targetWeight} stroke="#B91C1C" strokeDasharray="3 3" strokeWidth={1} />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#FFF" 
                  strokeWidth={3} 
                  dot={{ fill: '#070A0F', stroke: '#FFF', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#B91C1C', stroke: '#FFF', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Warning */}
      <div className="border border-white/5 p-5 flex gap-4 items-start rounded-sm opacity-60">
        <ShieldAlert className="text-white shrink-0 mt-0.5" size={16} />
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white leading-relaxed">
            Aviso de responsabilidade
          </p>
          <p className="text-[9px] text-[#8e9299] mt-1 pr-4 leading-relaxed">
            Evite cortes extremos. Ajuste seu plano com um profissional médico ou treinador qualificado.
          </p>
        </div>
      </div>
    </div>
  );
}
