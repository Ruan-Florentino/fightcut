import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Activity, Flame, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { ActivityLevel, Sex } from '../../types';

export function MetabolismCalculator({ onComplete }: { onComplete: () => void }) {
  const { profile, updateMetabolism, updateProfile } = useAppStore();
  
  const [sex, setSex] = useState<Sex>(profile?.sex || 'Homem');
  const [age, setAge] = useState(profile?.age || 25);
  const [height, setHeight] = useState(profile?.height || 175);
  const [weight, setWeight] = useState(profile?.currentWeight || 75);
  const [activity, setActivity] = useState<ActivityLevel>(profile?.activityLevel || 'Alto');
  
  // Calculate BMR (Mifflin-St Jeor)
  let bmr = sex === 'Homem' 
    ? (10 * weight) + (6.25 * height) - (5 * age) + 5
    : (10 * weight) + (6.25 * height) - (5 * age) - 161;
    
  bmr = Math.round(bmr);
  
  // Calculate TDEE
  const multipliers: Record<ActivityLevel, number> = {
    'Sedentário': 1.2,
    'Leve': 1.375,
    'Moderado': 1.55,
    'Alto': 1.725,
    'Atleta': 1.9
  };
  
  const tdee = Math.round(bmr * multipliers[activity]);
  
  // Suggest max 500 deficit
  const safeCutCalories = tdee - 500;
  
  const handleSave = () => {
    updateProfile({ sex, age, height, activityLevel: activity });
    
    const targetProtein = Math.round(weight * 2.2);
    const targetFat = Math.round(weight * 0.8);
    const targetCarbs = Math.round((safeCutCalories - (targetProtein * 4) - (targetFat * 9)) / 4);
    
    updateMetabolism({
      bmr,
      tdee,
      safeCutCalories,
      targetCalories: safeCutCalories,
      targetProtein,
      targetCarbs,
      targetFat,
      targetWater: Math.round(weight * 0.05 * 10) / 10, // 50ml per kg
      deficit: 500,
    });
    
    onComplete();
  };

  return (
    <div className="bg-[#0B0F14] p-5 border border-white/10 rounded-sm space-y-6">
      <div className="text-center space-y-2">
        <div className="w-10 h-10 rounded-full bg-fc-crimson/20 border border-fc-crimson/50 flex items-center justify-center mx-auto mb-3">
          <Activity size={20} className="text-fc-crimson" />
        </div>
        <h2 className="font-display font-black text-xl text-white uppercase tracking-tight">MOTOR DO CAMP</h2>
        <p className="text-[11px] font-bold text-[#8e9299] uppercase tracking-widest">Calcule sua base antes de cortar</p>
      </div>
      
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Sexo</label>
            <select 
              value={sex} 
              onChange={(e) => setSex(e.target.value as Sex)}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none"
            >
              <option value="Homem">Masculino</option>
              <option value="Mulher">Feminino</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Idade</label>
            <input 
              type="number" 
              value={age} 
              onChange={(e) => setAge(Number(e.target.value))}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Altura (cm)</label>
            <input 
              type="number" 
              value={height} 
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Peso (kg)</label>
            <input 
              type="number" 
              value={weight} 
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Nível de Atividade</label>
          <select 
            value={activity} 
            onChange={(e) => setActivity(e.target.value as ActivityLevel)}
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none"
          >
            <option value="Sedentário">Sedentário (pouco/nenhum)</option>
            <option value="Leve">Leve (1-3 dias/sem)</option>
            <option value="Moderado">Moderado (3-5 dias/sem)</option>
            <option value="Alto">Alto (6-7 dias/sem)</option>
            <option value="Atleta">Atleta / Camp Intenso (2x/dia)</option>
          </select>
        </div>
      </div>

      <div className="border border-white/10 rounded-sm p-4 bg-[#0a0a0a] space-y-4">
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">BASAL (BMR)</span>
          <span className="font-display font-black text-white">{bmr} KCAL</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">GASTO (TDEE)</span>
          <span className="font-display font-black text-white">{tdee} KCAL</span>
        </div>
        <div className="flex justify-between items-center pb-3 border-b border-white/5">
          <span className="text-[10px] font-bold text-fc-crimson uppercase tracking-widest flex items-center gap-1.5">
            <Flame size={12} /> META SEGURA
          </span>
          <span className="font-display font-black text-fc-crimson text-lg">{safeCutCalories} KCAL</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">DÉFICIT</span>
          <span className="font-display font-black text-white">-500 KCAL</span>
        </div>
      </div>

      <div className="flex items-start gap-3 bg-fc-crimson/10 p-3 rounded-sm border border-fc-crimson/30">
        <ShieldAlert size={16} className="text-fc-crimson flex-shrink-0 mt-0.5" />
        <p className="text-[9.5px] font-bold text-fc-crimson/90 uppercase tracking-widest leading-relaxed">
          Para preservar gás, força e recuperação, o FightCut recomenda déficit máximo de 500 kcal por dia. Estimativas de basal e gasto diário são aproximações. Use com acompanhamento profissional.
        </p>
      </div>

      <Button onClick={handleSave} className="w-full h-12 uppercase tracking-[0.2em] text-[11px] font-black">
        Usar como meta da dieta
      </Button>
    </div>
  );
}
