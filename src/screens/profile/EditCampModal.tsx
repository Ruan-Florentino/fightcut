import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { Button } from '../../components/Button';
import { useAppStore } from '../../store/useAppStore';
import { Sport, Intensity, ActivityLevel, Sex } from '../../types';

export function EditCampModal({ onClose }: { onClose: () => void }) {
  const { profile, updateProfile } = useAppStore();
  
  const [name, setName] = useState(profile?.name || '');
  const [sport, setSport] = useState<Sport>(profile?.sport || 'MMA');
  const [currentWeight, setCurrentWeight] = useState(profile?.currentWeight?.toString() || '');
  const [targetWeight, setTargetWeight] = useState(profile?.targetWeight?.toString() || '');
  const [weighInDate, setWeighInDate] = useState(profile?.weighInDate || '');
  const [intensity, setIntensity] = useState<Intensity>(profile?.intensity || 'Intenso');
  const [fightTrainingsPerWeek, setFightTrainingsPerWeek] = useState(profile?.fightTrainingsPerWeek?.toString() || '6');
  const [cardiosPerWeek, setCardiosPerWeek] = useState(profile?.cardiosPerWeek?.toString() || '4');
  const [age, setAge] = useState(profile?.age?.toString() || '');
  const [height, setHeight] = useState(profile?.height?.toString() || '');
  const [sex, setSex] = useState<Sex>(profile?.sex || 'Homem');
  const [activityLevel, setActivityLevel] = useState<ActivityLevel>(profile?.activityLevel || 'Alto');

  const sports: Sport[] = ['MMA', 'Jiu-jitsu', 'No-gi', 'Wrestling', 'Boxe', 'Muay Thai', 'Sambo', 'Karatê', 'Outro'];
  const intensities: Intensity[] = ['Leve', 'Moderado', 'Intenso', 'Guerra'];
  const activityLevels: ActivityLevel[] = ['Sedentário', 'Leve', 'Moderado', 'Alto', 'Atleta'];
  const sexes: Sex[] = ['Homem', 'Mulher'];

  const handleSave = () => {
    updateProfile({
      name,
      sport,
      currentWeight: parseFloat(currentWeight) || 0,
      targetWeight: parseFloat(targetWeight) || 0,
      weighInDate,
      intensity,
      fightTrainingsPerWeek: parseInt(fightTrainingsPerWeek, 10) || 0,
      cardiosPerWeek: parseInt(cardiosPerWeek, 10) || 0,
      age: parseInt(age, 10) || undefined,
      height: parseFloat(height) || undefined,
      sex,
      activityLevel
    });
    
    // In a real app, you might also trigger a re-calculation of BMR/TDEE here 
    // if age/height/sex/activity changed.

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#070A0F] border border-white/10 w-full max-w-sm rounded-sm p-6 space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="flex justify-between items-center sticky top-0 bg-[#070A0F] z-10 py-2 border-b border-white/5">
          <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">EDITAR CAMP</h3>
          <button onClick={onClose} className="text-[#8e9299] hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Nome de Guerra</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)}
              className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Modalidade</label>
              <select 
                value={sport} 
                onChange={e => setSport(e.target.value as Sport)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson transition-colors"
              >
                {sports.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Intensidade</label>
              <select 
                value={intensity} 
                onChange={e => setIntensity(e.target.value as Intensity)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson transition-colors"
              >
                {intensities.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Peso Atual (kg)</label>
              <input 
                type="number" 
                step="0.1"
                value={currentWeight} 
                onChange={e => setCurrentWeight(e.target.value)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Peso Alvo (kg)</label>
              <input 
                type="number" 
                step="0.1"
                value={targetWeight} 
                onChange={e => setTargetWeight(e.target.value)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Data da Pesagem</label>
            <input 
              type="date" 
              value={weighInDate} 
              onChange={e => setWeighInDate(e.target.value)}
              className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Treinos/Sem</label>
              <input 
                type="number" 
                value={fightTrainingsPerWeek} 
                onChange={e => setFightTrainingsPerWeek(e.target.value)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Cardios/Sem</label>
              <input 
                type="number" 
                value={cardiosPerWeek} 
                onChange={e => setCardiosPerWeek(e.target.value)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <h4 className="text-[10px] font-bold text-white uppercase tracking-widest mb-3">Dados Biométricos</h4>
            
            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Idade</label>
                <input 
                  type="number" 
                  value={age} 
                  onChange={e => setAge(e.target.value)}
                  className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors text-center"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Altura (cm)</label>
                <input 
                  type="number" 
                  value={height} 
                  onChange={e => setHeight(e.target.value)}
                  className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson transition-colors text-center"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Sexo</label>
                <select 
                  value={sex} 
                  onChange={e => setSex(e.target.value as Sex)}
                  className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson transition-colors text-center px-1"
                >
                  {sexes.map(s => <option key={s} value={s}>{s.substring(0,3)}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Nível de Atividade</label>
              <select 
                value={activityLevel} 
                onChange={e => setActivityLevel(e.target.value as ActivityLevel)}
                className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson transition-colors"
              >
                {activityLevels.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Button onClick={handleSave} className="w-full h-12 flex items-center justify-center gap-2">
            <Save size={18} />
            SALVAR ALTERAÇÕES
          </Button>
        </div>
      </div>
    </div>
  );
}
