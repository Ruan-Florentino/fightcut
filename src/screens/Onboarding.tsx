import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '../components/Button';
import { SafeImageBackground } from '../components/SafeImageBackground';
import { useAppStore } from '../store/useAppStore';
import { type Sport, type Intensity } from '../types';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import fighterBg from '../assets/images/fighter_running_dagestan_bright_1783094541466.jpg';

export function Onboarding() {
  const completeOnboarding = useAppStore(state => state.completeOnboarding);
  const [step, setStep] = useState(0);
  
  const [name, setName] = useState('');
  const [sport, setSport] = useState<Sport>('MMA');
  const [currentWeight, setCurrentWeight] = useState('');
  const [targetWeight, setTargetWeight] = useState('');
  const [weighInDate, setWeighInDate] = useState('');
  const [fightTrainings, setFightTrainings] = useState('5');
  const [cardios, setCardios] = useState('3');
  const [intensity, setIntensity] = useState<Intensity>('Moderado');
  const [errorMsg, setErrorMsg] = useState('');

  const isAggressiveCut = () => {
    if (!currentWeight || !targetWeight || !weighInDate) return false;
    const cw = Number(currentWeight);
    const tw = Number(targetWeight);
    const date = new Date(weighInDate);
    const today = new Date();
    const diffTime = Math.abs(date.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 0) return false;
    const weeklyCut = ((cw - tw) / cw) / (diffDays / 7);
    return weeklyCut > 0.015; // More than 1.5% of body weight per week is aggressive
  };

  const handleComplete = () => {
    completeOnboarding({
      name,
      sport,
      currentWeight: Number(currentWeight),
      targetWeight: Number(targetWeight),
      weighInDate: weighInDate,
      fightTrainingsPerWeek: Number(fightTrainings),
      cardiosPerWeek: Number(cardios),
      intensity,
      startDate: new Date().toISOString(),
    });
  };

  const validateStep2 = () => {
    setErrorMsg('');
    const cw = Number(currentWeight);
    const tw = Number(targetWeight);
    if (!cw || cw <= 0) {
      setErrorMsg('Peso atual inválido.');
      return false;
    }
    if (!tw || tw <= 0) {
      setErrorMsg('Peso alvo inválido.');
      return false;
    }
    if (!weighInDate) {
      setErrorMsg('Data da pesagem é obrigatória.');
      return false;
    }
    const date = new Date(weighInDate);
    const today = new Date();
    if (date <= today) {
      setErrorMsg('Data da pesagem deve ser no futuro.');
      return false;
    }
    return true;
  };

  const steps = [
    {
      id: 'welcome',
      content: (
        <div className="flex flex-col min-h-screen p-6 pt-20 relative">
          <div className="absolute inset-0 pointer-events-none z-0">
            <SafeImageBackground
              imageUrl="https://images.unsplash.com/photo-1526676537331-7927c65f964d?auto=format&fit=crop&w=1200&q=80"
              fallbackType="mountainCamp"
              className="absolute inset-0 z-0"
              overlayOpacity={0.4}
            />
          </div>

          <div className="relative z-10 flex flex-col flex-1">
            <motion.div initial={{ scale: 0.98, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-12">
              <h1 className="text-5xl font-display font-black mb-4 tracking-tighter uppercase leading-none text-white">
                VAMOS MONTAR<br/><span className="text-[#c9a45c]">SEU CAMP.</span>
              </h1>
              <p className="text-[#8e9299] text-[11px] font-bold uppercase tracking-[0.2em] leading-relaxed max-w-[280px]">
                PESO, PRAZO, TREINO E ROTINA. EM MENOS DE 2 MINUTOS VOCÊ SAI COM UM PLANO INICIAL.
              </p>
            </motion.div>

            <div className="space-y-3 w-full mb-12">
              <div className="camp-card p-4 flex items-center gap-4">
                <div className="camp-texture-carbon" />
                <div className="relative z-10 w-8 h-8 bg-[#070A0F] border border-white/20 flex items-center justify-center text-[#8e9299] font-display font-black rounded-sm">1</div>
                <div className="relative z-10 font-black text-[11px] uppercase tracking-[0.2em] text-white">IDENTIDADE</div>
              </div>
              <div className="camp-card p-4 flex items-center gap-4">
                <div className="camp-texture-carbon" />
                <div className="relative z-10 w-8 h-8 bg-[#070A0F] border border-white/20 flex items-center justify-center text-[#8e9299] font-display font-black rounded-sm">2</div>
                <div className="relative z-10 font-black text-[11px] uppercase tracking-[0.2em] text-white">BALANÇA & PRAZO</div>
              </div>
              <div className="camp-card p-4 flex items-center gap-4">
                <div className="camp-texture-carbon" />
                <div className="relative z-10 w-8 h-8 bg-[#070A0F] border border-white/20 flex items-center justify-center text-[#8e9299] font-display font-black rounded-sm">3</div>
                <div className="relative z-10 font-black text-[11px] uppercase tracking-[0.2em] text-white">ROTINA</div>
              </div>
            </div>

            <Button onClick={() => setStep(1)} size="lg" className="w-full mt-auto mb-8 rounded-sm bg-white text-black hover:bg-gray-200 border-none h-14 font-black tracking-[0.2em] text-[11px] uppercase">
              COMEÇAR
            </Button>
          </div>
        </div>
      )
    },
    {
      id: 'basics',
      content: (
        <div className="flex flex-col min-h-screen p-6 pt-12 relative">
          <div className="absolute inset-0 pointer-events-none z-0">
            <SafeImageBackground
              imageUrl="https://images.unsplash.com/photo-1595078475328-1ab05d41660c?auto=format&fit=crop&w=1200&q=80"
              fallbackType="mountainCamp"
              className="absolute inset-0"
              overlayOpacity={0.3}
            />
          </div>
          <div className="relative z-10 flex-1 flex flex-col">
            <button onClick={() => setStep(0)} className="w-10 h-10 mb-6 flex items-center justify-center rounded-sm camp-card text-[#8e9299] hover:text-white"><div className="camp-texture-carbon" /><ArrowLeft size={16} className="relative z-10" /></button>
            <h2 className="text-4xl font-display font-black tracking-tighter mb-8 uppercase text-white leading-none">QUEM VAI<br/>PRO TATAME?</h2>
          
          <div className="space-y-8 flex-1">
            <div>
              <label className="block text-[9px] font-bold text-[#8e9299] mb-3 uppercase tracking-[0.2em]">NOME DE GUERRA OU APELIDO</label>
              <input 
                type="text" 
                value={name} 
                onChange={e => setName(e.target.value)}
                className="w-full camp-card p-4 text-white font-display font-black text-xl uppercase tracking-wider focus:outline-none focus:border-fc-crimson transition-colors"
                placeholder="SEU NOME"
              />
            </div>
            
            <div>
              <label className="block text-[9px] font-bold text-[#8e9299] mb-3 uppercase tracking-[0.2em]">QUAL SUA MODALIDADE PRINCIPAL?</label>
              <div className="grid grid-cols-2 gap-2">
                {['MMA', 'Jiu-jitsu', 'No-gi', 'Wrestling', 'Boxe', 'Muay Thai', 'Sambo', 'Karatê', 'Outro'].map(s => (
                  <button
                    key={s}
                    onClick={() => setSport(s as Sport)}
                    className={`p-3 border font-black uppercase tracking-[0.1em] transition-all text-[10px] rounded-sm relative overflow-hidden group ${sport === s ? 'bg-fc-crimson/10 border-fc-crimson text-white' : 'camp-card text-[#8e9299] hover:border-white/30 hover:text-white'}`}
                  >
                    <div className="camp-texture-carbon" />
                    <span className="relative z-10">{s}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="relative z-10">
            <Button 
              disabled={!name} 
              onClick={() => setStep(2)} 
              className="w-full mb-8 h-14 rounded-sm bg-fc-crimson hover:bg-fc-crimson-dark border-none font-black tracking-[0.2em] text-[11px] uppercase"
            >
              AVANÇAR
            </Button>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'weight',
      content: (
        <div className="flex flex-col min-h-screen p-6 pt-12 relative">
          <div className="absolute inset-0 pointer-events-none z-0">
            <SafeImageBackground
              imageUrl="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80"
              fallbackType="dietCamp"
              className="absolute inset-0 z-0"
              overlayOpacity={0.6}
            />
          </div>
          <div className="relative z-10 flex-1 flex flex-col">
            <button onClick={() => setStep(1)} className="w-10 h-10 mb-6 flex items-center justify-center rounded-sm camp-card text-[#8e9299] hover:text-white"><div className="camp-texture-carbon" /><ArrowLeft size={16} className="relative z-10" /></button>
            <h2 className="text-4xl font-display font-black tracking-tighter mb-8 uppercase text-white leading-none">BALANÇA & PRAZO</h2>
          
          <div className="space-y-4 flex-1">
            {errorMsg && (
              <div className="p-3 bg-fc-crimson/10 border border-fc-crimson text-fc-crimson text-[9px] uppercase tracking-[0.1em] font-bold rounded-sm">
                {errorMsg}
              </div>
            )}
            <div className="camp-card p-5 focus-within:border-white/30 transition-colors">
              <div className="camp-texture-carbon" />
              <label className="block text-[9px] font-bold text-[#8e9299] mb-2 uppercase tracking-[0.2em] relative z-10">PESO ATUAL (KG)</label>
              <input 
                type="number" 
                value={currentWeight} 
                onChange={e => setCurrentWeight(e.target.value)}
                className="w-full bg-transparent text-white text-4xl font-display font-black focus:outline-none placeholder:text-white/10 relative z-10"
                placeholder="0.0"
                step="0.1"
              />
            </div>
            
            <div className="camp-card p-5 focus-within:border-[#c9a45c] transition-colors">
              <div className="absolute top-0 right-0 w-2 h-full bg-[#c9a45c] z-10" />
              <div className="camp-texture-carbon" />
              <label className="block text-[9px] font-bold text-[#8e9299] mb-2 uppercase tracking-[0.2em] relative z-10">PESO ALVO (KG)</label>
              <input 
                type="number" 
                value={targetWeight} 
                onChange={e => setTargetWeight(e.target.value)}
                className="w-full bg-transparent text-[#c9a45c] text-4xl font-display font-black focus:outline-none placeholder:text-[#c9a45c]/30 relative z-10 rounded-sm"
                placeholder="0.0"
                step="0.1"
              />
            </div>

            <div className="camp-card p-5 focus-within:border-white/30 transition-colors">
              <div className="camp-texture-carbon" />
              <label className="block text-[9px] font-bold text-[#8e9299] mb-2 uppercase tracking-[0.2em] relative z-10">DATA DA PESAGEM</label>
              <input 
                type="date" 
                value={weighInDate} 
                onChange={e => setWeighInDate(e.target.value)}
                className="w-full bg-transparent text-white text-2xl font-display font-black focus:outline-none placeholder:text-white/20 relative z-10 [color-scheme:dark]"
              />
            </div>
          </div>

          <div className="relative z-10">
            <Button 
              disabled={!currentWeight || !targetWeight || !weighInDate} 
              onClick={() => {
                if (validateStep2()) setStep(3);
              }} 
              className="w-full h-14 rounded-sm bg-fc-crimson hover:bg-fc-crimson-dark border-none font-black tracking-[0.2em] text-[11px] uppercase mb-8"
            >
              AVANÇAR
            </Button>
          </div>
          </div>
        </div>
      )
    },
    {
      id: 'intensity',
      content: (
        <div className="flex flex-col min-h-screen p-6 pt-12 relative overflow-hidden bg-[#070A0F]">
          <div className="absolute inset-0 pointer-events-none z-0">
            <SafeImageBackground
              imageUrl="https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=80"
              fallbackType="runningCamp"
              className="absolute inset-0"
              overlayOpacity={0.4}
            />
          </div>

          <div className="relative z-10 flex-1 flex flex-col">
            <button onClick={() => setStep(2)} className="w-10 h-10 mb-6 flex items-center justify-center rounded-sm camp-card text-[#8e9299] hover:text-white"><div className="camp-texture-carbon" /><ArrowLeft size={16} className="relative z-10" /></button>
            <h2 className="text-4xl font-display font-black tracking-tighter mb-2 uppercase text-white drop-shadow-md leading-none">
              ROTINA DO CAMP
            </h2>
            <p className="text-[#8e9299] text-[9px] font-bold uppercase tracking-[0.2em] mb-8">
              SEM IMPROVISO ATÉ A PESAGEM.
            </p>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="camp-card p-4">
                <div className="camp-texture-carbon" />
                <label className="block text-[8px] font-bold text-[#8e9299] mb-2 uppercase tracking-[0.1em] relative z-10">TREINOS LUTA/SEMANA</label>
                <input 
                  type="number" 
                  value={fightTrainings} 
                  onChange={e => setFightTrainings(e.target.value)}
                  className="w-full bg-transparent text-white text-3xl font-display font-black focus:outline-none relative z-10"
                  min="0"
                />
              </div>
              <div className="camp-card p-4">
                <div className="camp-texture-carbon" />
                <label className="block text-[8px] font-bold text-[#8e9299] mb-2 uppercase tracking-[0.1em] relative z-10">CARDIOS/SEMANA</label>
                <input 
                  type="number" 
                  value={cardios} 
                  onChange={e => setCardios(e.target.value)}
                  className="w-full bg-transparent text-white text-3xl font-display font-black focus:outline-none relative z-10"
                  min="0"
                />
              </div>
            </div>

            <label className="block text-[9px] font-bold text-[#8e9299] mb-3 uppercase tracking-[0.2em]">INTENSIDADE DO CAMP</label>
            <div className="space-y-3 flex-1 overflow-y-auto pb-4">
              {[
                { id: 'Leve', desc: 'Manutenção / Off-season', num: '1.' },
                { id: 'Moderado', desc: 'Ritmo constante', num: '2.' },
                { id: 'Intenso', desc: 'Foco total no corte', num: '3.' },
                { id: 'Guerra', desc: 'Treino duplo, dieta restrita', num: '4.' }
              ].map(opt => {
                const isSelected = intensity === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setIntensity(opt.id as Intensity)}
                    className={`w-full p-4 border flex items-center justify-between text-left transition-all rounded-sm relative overflow-hidden group ${
                      isSelected 
                        ? 'bg-fc-crimson/10 border-fc-crimson' 
                        : 'camp-card hover:border-white/30'
                    }`}
                  >
                    {!isSelected && <div className="camp-texture-carbon" />}
                    <div className="flex items-center gap-4 relative z-10">
                      <span className={`font-display font-black text-xl leading-none mt-0.5 ${isSelected ? 'text-fc-crimson' : 'text-[#8e9299]'}`}>
                        {opt.num}
                      </span>
                      <div>
                        <div className={`font-display font-black uppercase tracking-widest text-lg leading-none mb-1 ${isSelected ? 'text-white' : 'text-[#8e9299]'}`}>
                          {opt.id}
                        </div>
                        <div className={`text-[9px] uppercase tracking-[0.1em] font-bold ${isSelected ? 'text-fc-crimson/80' : 'text-[#8e9299]'}`}>
                          {opt.desc}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 pb-8">
              <Button 
                disabled={!fightTrainings || !cardios}
                onClick={() => setStep(4)} 
                className="w-full h-14 rounded-sm bg-fc-crimson hover:bg-fc-crimson-dark border-none text-white font-black tracking-[0.2em] text-[11px] uppercase transition-all"
              >
                GERAR CAMP
              </Button>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'summary',
      content: (
        <div className="flex flex-col min-h-screen p-6 pt-12 relative">
          <div className="absolute inset-0 pointer-events-none z-0">
            <SafeImageBackground
              imageUrl="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=1200&q=80"
              fallbackType="wrestlingCamp"
              className="absolute inset-0 z-0"
              overlayOpacity={0.5}
            />
          </div>
          <div className="relative z-10 flex-1 flex flex-col">
            <h2 className="text-4xl font-display font-black tracking-tighter mb-2 uppercase text-white leading-none">CAMP MONTADO.</h2>
            <p className="text-[#8e9299] text-[9px] uppercase tracking-[0.2em] font-bold mb-8">
              AGORA CADA DIA VIRA UMA MISSÃO.
            </p>
          
          <div className="space-y-4 flex-1">
            <div className="camp-card p-6">
              <div className="absolute top-0 right-0 w-2 h-full bg-[#c9a45c] z-10" />
              <div className="camp-texture-stone" />
              
              <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-4 relative z-10">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white font-bold">RESUMO DO SEU CAMP</p>
              </div>
              
              <div className="grid grid-cols-2 gap-y-6 gap-x-4 relative z-10">
                <div>
                  <div className="text-[#8e9299] text-[9px] font-bold uppercase tracking-[0.2em] mb-1">PESO ATUAL</div>
                  <div className="text-2xl font-display font-black">{currentWeight}</div>
                </div>
                <div>
                  <div className="text-[#8e9299] text-[9px] font-bold uppercase tracking-[0.2em] mb-1">PESO ALVO</div>
                  <div className="text-2xl font-display font-black text-[#c9a45c]">{targetWeight}</div>
                </div>
                <div>
                  <div className="text-[#8e9299] text-[9px] font-bold uppercase tracking-[0.2em] mb-1">CORTE</div>
                  <div className="text-xl font-display font-black">{(Number(currentWeight) - Number(targetWeight)).toFixed(1)}kg</div>
                </div>
                <div>
                  <div className="text-[#8e9299] text-[9px] font-bold uppercase tracking-[0.2em] mb-1">DATA</div>
                  <div className="text-xl font-display font-black">{new Date(weighInDate).toLocaleDateString('pt-BR')}</div>
                </div>
              </div>
            </div>

            {isAggressiveCut() && (
              <div className="border border-fc-crimson/50 bg-fc-crimson/10 p-5 mt-4 flex gap-4 items-start rounded-sm">
                <ShieldAlert className="text-fc-crimson shrink-0 mt-0.5" size={16} />
                <div>
                  <h4 className="text-fc-crimson font-display font-black uppercase tracking-widest mb-1 text-sm">ALERTA DE CORTE</h4>
                  <p className="text-[9px] font-bold uppercase tracking-[0.1em] text-fc-crimson/80 leading-relaxed">
                    Atenção: esse corte pode ser agressivo para o prazo. Ajuste com treinador, nutricionista ou médico.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="relative z-10 mb-8 mt-4">
            <Button onClick={handleComplete} className="w-full h-14 rounded-sm bg-white text-black hover:bg-gray-200 border-none font-black uppercase tracking-[0.2em] text-[11px]">
              ENTRAR NO CAMP
            </Button>
          </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-[#070A0F] text-white selection:bg-fc-crimson">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {steps[step].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
