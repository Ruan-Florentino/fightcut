import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { X, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { Button } from '../../components/Button';
import { Intensity, TrainingSession, Exercise } from '../../types';
import { format } from 'date-fns';

export function RecordTrainingModal({ onClose }: { onClose: () => void }) {
  const { saveTrainingSession, addXP } = useAppStore();
  const today = format(new Date(), 'yyyy-MM-dd');
  
  const [type, setType] = useState('Jiu-jitsu');
  const [duration, setDuration] = useState(60);
  const [intensity, setIntensity] = useState<Intensity>('Moderado');
  const [feeling, setFeeling] = useState<"inteiro" | "cansado" | "quebrado" | "morto">('cansado');
  const [rounds, setRounds] = useState(0);
  const [notes, setNotes] = useState('');

  // Musculação
  const [muscleGroup, setMuscleGroup] = useState('Full Body');
  const [exercises, setExercises] = useState<Exercise[]>([]);

  // CrossFit
  const [wodType, setWodType] = useState('AMRAP');
  const [wodTime, setWodTime] = useState('');
  const [wodReps, setWodReps] = useState<number>(0);

  // Cardio
  const [cardioType, setCardioType] = useState('Corrida');
  const [distance, setDistance] = useState<number>(0);
  const [pace, setPace] = useState('');

  const types = ['Jiu-jitsu', 'No-gi', 'MMA', 'Wrestling', 'Boxe', 'Muay Thai', 'Cardio', 'Musculação', 'CrossFit / WOD', 'Mobilidade', 'Recuperação', 'Outro'];
  const muscleGroups = ['Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps', 'Pernas', 'Posterior', 'Glúteos', 'Panturrilha', 'Abdômen', 'Full Body', 'Upper', 'Lower', 'Push', 'Pull', 'Legs'];
  const wodTypes = ['AMRAP', 'EMOM', 'For Time', 'Tabata', 'Chipper', 'Strength + Metcon', 'Benchmark'];
  const cardioTypes = ['Corrida', 'Bike', 'Natação', 'Caminhada', 'Esteira', 'Escada', 'Corda', 'HIIT', 'Zona 2', 'Tiros', 'Cardio pós-treino', 'Cardio em jejum'];

  const addExercise = () => {
    setExercises([...exercises, { id: Math.random().toString(36).substring(7), name: '', sets: 3, reps: '10', weight: 0 }]);
  };

  const updateExercise = (id: string, field: keyof Exercise, value: any) => {
    setExercises(exercises.map(ex => ex.id === id ? { ...ex, [field]: value } : ex));
  };

  const removeExercise = (id: string) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };

  const handleSave = () => {
    const session: TrainingSession = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      duration,
      intensity,
      feeling,
      notes,
    };

    if (['Jiu-jitsu', 'No-gi', 'MMA', 'Wrestling', 'Boxe', 'Muay Thai', 'Sparring', 'Drilling'].includes(type)) {
      if (rounds > 0) session.rounds = rounds;
    } else if (type === 'Musculação') {
      session.muscleGroup = muscleGroup;
      session.exercises = exercises.filter(ex => ex.name.trim() !== '');
    } else if (type === 'CrossFit / WOD') {
      session.wodType = wodType;
      session.time = wodTime;
      if (wodReps > 0) session.totalReps = wodReps;
      if (rounds > 0) session.rounds = rounds;
    } else if (type === 'Cardio') {
      session.cardioType = cardioType;
      if (distance > 0) session.distance = distance;
      if (pace) session.pace = pace;
    }

    saveTrainingSession(today, session);
    addXP(30);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0B0F14] border border-white/5 w-full max-w-sm rounded-sm p-5 space-y-6 max-h-[90vh] overflow-y-auto relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        
        <div className="flex justify-between items-center sticky top-0 bg-[#0B0F14]/90 backdrop-blur-sm z-10 py-2 border-b border-white/5 relative">
          <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">Registrar Treino</h3>
          <button onClick={onClose} className="text-[#8e9299] hover:text-white">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4 relative z-10">
          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Modalidade</label>
            <select 
              value={type} 
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson"
            >
              {types.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Duração (min)</label>
              <input 
                type="number" 
                value={duration} 
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson"
              />
            </div>
            
            {['Jiu-jitsu', 'No-gi', 'MMA', 'Wrestling', 'Boxe', 'Muay Thai'].includes(type) && (
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Rounds (opcional)</label>
                <input 
                  type="number" 
                  value={rounds || ''} 
                  onChange={(e) => setRounds(Number(e.target.value))}
                  placeholder="Ex: 5"
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson"
                />
              </div>
            )}
          </div>

          {/* MUSCULAÇÃO FIELDS */}
          {type === 'Musculação' && (
            <div className="space-y-4 border-t border-white/10 pt-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Grupo Muscular</label>
                <select 
                  value={muscleGroup} 
                  onChange={(e) => setMuscleGroup(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson"
                >
                  {muscleGroups.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Exercícios</label>
                  <button onClick={addExercise} className="text-fc-crimson flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
                    <Plus size={12} /> Adicionar
                  </button>
                </div>
                
                {exercises.length === 0 && (
                  <p className="text-[10px] text-[#8e9299] italic">Nenhum exercício detalhado.</p>
                )}

                {exercises.map((ex, index) => (
                  <div key={ex.id} className="bg-[#0a0a0a] border border-white/5 p-3 rounded-sm space-y-2 relative group">
                    <button onClick={() => removeExercise(ex.id)} className="absolute top-2 right-2 text-[#8e9299] hover:text-fc-crimson opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 size={14} />
                    </button>
                    <input 
                      type="text" 
                      placeholder="Nome do exercício"
                      value={ex.name}
                      onChange={(e) => updateExercise(ex.id, 'name', e.target.value)}
                      className="w-full bg-transparent border-b border-white/10 pb-1 text-white text-sm font-bold placeholder:text-[#8e9299]/50 outline-none focus:border-fc-crimson"
                    />
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest">Séries</label>
                        <input 
                          type="number" 
                          value={ex.sets}
                          onChange={(e) => updateExercise(ex.id, 'sets', Number(e.target.value))}
                          className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-2 text-white text-xs font-bold outline-none text-center"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest">Reps</label>
                        <input 
                          type="text" 
                          value={ex.reps}
                          onChange={(e) => updateExercise(ex.id, 'reps', e.target.value)}
                          className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-2 text-white text-xs font-bold outline-none text-center"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest">Carga (kg)</label>
                        <input 
                          type="number" 
                          value={ex.weight}
                          onChange={(e) => updateExercise(ex.id, 'weight', Number(e.target.value))}
                          className="w-full bg-[#0B0F14] border border-white/10 rounded-sm p-2 text-white text-xs font-bold outline-none text-center"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CROSSFIT FIELDS */}
          {type === 'CrossFit / WOD' && (
            <div className="space-y-4 border-t border-white/10 pt-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Tipo de WOD</label>
                <select 
                  value={wodType} 
                  onChange={(e) => setWodType(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson"
                >
                  {wodTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Tempo Total</label>
                  <input 
                    type="text" 
                    placeholder="Ex: 15:30"
                    value={wodTime} 
                    onChange={(e) => setWodTime(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Rounds Feitos</label>
                  <input 
                    type="number" 
                    value={rounds || ''} 
                    onChange={(e) => setRounds(Number(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson"
                  />
                </div>
              </div>
            </div>
          )}

          {/* CARDIO FIELDS */}
          {type === 'Cardio' && (
            <div className="space-y-4 border-t border-white/10 pt-4">
              <div className="space-y-1.5">
                <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Tipo de Cardio</label>
                <select 
                  value={cardioType} 
                  onChange={(e) => setCardioType(e.target.value)}
                  className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold appearance-none outline-none focus:border-fc-crimson"
                >
                  {cardioTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Distância (km)</label>
                  <input 
                    type="number" 
                    step="0.1"
                    placeholder="Ex: 5.5"
                    value={distance || ''} 
                    onChange={(e) => setDistance(Number(e.target.value))}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Pace / Ritmo</label>
                  <input 
                    type="text" 
                    placeholder="Ex: 5:30/km"
                    value={pace} 
                    onChange={(e) => setPace(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold outline-none focus:border-fc-crimson"
                  />
                </div>
              </div>
            </div>
          )}

          <div className="space-y-1.5 pt-2 border-t border-white/10">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Intensidade</label>
            <div className="grid grid-cols-4 gap-1">
              {(['Leve', 'Moderado', 'Intenso', 'Guerra'] as Intensity[]).map(i => (
                <button
                  key={i}
                  onClick={() => setIntensity(i)}
                  className={`py-2 text-[9px] font-black uppercase tracking-widest rounded-sm border ${
                    intensity === i ? 'bg-fc-crimson border-fc-crimson text-white' : 'bg-[#0a0a0a] border-white/10 text-[#8e9299] hover:bg-white/5'
                  }`}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Sensação pós-treino</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { val: 'inteiro', label: 'Inteiro' },
                { val: 'cansado', label: 'Cansado' },
                { val: 'quebrado', label: 'Quebrado' },
                { val: 'morto', label: 'Morto, mas entregue' }
              ].map(f => (
                <button
                  key={f.val}
                  onClick={() => setFeeling(f.val as any)}
                  className={`py-3 px-2 text-[10px] font-black uppercase tracking-widest rounded-sm border transition-colors ${
                    feeling === f.val ? 'bg-white text-black border-white' : 'bg-[#0a0a0a] border-white/10 text-[#8e9299] hover:bg-white/5'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest">Anotações / Descrição</label>
            <textarea 
              value={notes} 
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Como foi o treino?"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm p-3 text-white text-sm font-bold resize-none h-20 outline-none focus:border-fc-crimson"
            />
          </div>
        </div>

        <Button onClick={handleSave} className="w-full h-12 flex items-center justify-center gap-2">
          <CheckCircle2 size={16} />
          <span>Salvar Treino</span>
        </Button>
      </div>
    </div>
  );
}
