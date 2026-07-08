import React, { useState } from 'react';
import { Camera, Zap, CheckCircle2, X, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/Button';
import { MealFood } from '../../types';

export function PhotoMealEstimator({ 
  onConfirm, 
  onClose 
}: { 
  onConfirm: (foods: MealFood[]) => void, 
  onClose: () => void 
}) {
  const [step, setStep] = useState<'upload' | 'analyzing' | 'result'>('upload');
  const [estimatedFoods, setEstimatedFoods] = useState<MealFood[]>([]);

  const handleUpload = () => {
    setStep('analyzing');
    
    // Mocking an AI analysis delay
    setTimeout(() => {
      const mockResult: MealFood[] = [
        {
          id: 'ai-1',
          foodId: 'f1',
          name: 'Arroz branco cozido',
          grams: 180,
          calories: 234,
          protein: 4.5,
          carbs: 50.4,
          fat: 0.4
        },
        {
          id: 'ai-2',
          foodId: 'f3',
          name: 'Frango grelhado',
          grams: 160,
          calories: 254,
          protein: 51.2,
          carbs: 0,
          fat: 4.0
        },
        {
          id: 'ai-3',
          foodId: 'f2',
          name: 'Feijão carioca cozido',
          grams: 120,
          calories: 91,
          protein: 5.8,
          carbs: 16.3,
          fat: 0.6
        }
      ];
      setEstimatedFoods(mockResult);
      setStep('result');
    }, 2500);
  };

  const totalCals = estimatedFoods.reduce((sum, f) => sum + f.calories, 0);
  const totalPro = estimatedFoods.reduce((sum, f) => sum + f.protein, 0);
  const totalCarb = estimatedFoods.reduce((sum, f) => sum + f.carbs, 0);
  const totalFat = estimatedFoods.reduce((sum, f) => sum + f.fat, 0);

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-[#0B0F14] border border-white/10 rounded-sm overflow-hidden flex flex-col relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        
        <div className="flex justify-between items-center p-4 border-b border-white/5 bg-[#070A0F] relative z-10">
          <h3 className="font-display font-black text-white uppercase tracking-wider flex items-center gap-2">
            <Zap size={16} className="text-fc-crimson" />
            Visão de Máquina
          </h3>
          <button onClick={onClose} className="text-[#8e9299] hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-6">
          {step === 'upload' && (
            <div className="space-y-6">
              <div 
                onClick={handleUpload}
                className="w-full h-48 border-2 border-dashed border-white/20 rounded-sm flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-fc-crimson/50 hover:bg-white/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-fc-crimson/20 group-hover:text-fc-crimson transition-all text-[#8e9299]">
                  <Camera size={24} />
                </div>
                <div className="text-center">
                  <p className="font-bold text-white text-sm">Tirar foto do prato</p>
                  <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mt-1">Ou fazer upload da galeria</p>
                </div>
              </div>
              <div className="bg-[#0a0a0a] border border-white/5 p-3 rounded-sm">
                <p className="text-[10px] text-[#8e9299] font-bold uppercase tracking-widest leading-relaxed text-center">
                  A IA multimodal estimará os alimentos e macros. O modelo pode cometer erros de volume.
                </p>
              </div>
            </div>
          )}

          {step === 'analyzing' && (
            <div className="flex flex-col items-center justify-center py-12 space-y-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-white/10 flex items-center justify-center">
                  <Zap size={24} className="text-fc-crimson animate-pulse" />
                </div>
                <div className="absolute inset-0 rounded-full border-t-2 border-fc-crimson animate-spin"></div>
              </div>
              <div className="text-center space-y-1">
                <p className="font-display font-black text-white uppercase tracking-widest text-lg">Analisando Prato</p>
                <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Extraindo volume e densidade...</p>
              </div>
            </div>
          )}

          {step === 'result' && (
            <div className="space-y-6 animate-in fade-in zoom-in duration-300">
              <div className="bg-fc-crimson/10 border border-fc-crimson/30 p-3 rounded-sm flex items-start gap-3">
                <AlertTriangle size={16} className="text-fc-crimson flex-shrink-0 mt-0.5" />
                <p className="text-[9px] font-bold text-fc-crimson/90 uppercase tracking-widest leading-relaxed">
                  Estimativa por foto pode errar. Confirme os alimentos e quantidades antes de salvar.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em]">IDENTIFICADOS</h4>
                <div className="bg-[#0a0a0a] border border-white/10 rounded-sm divide-y divide-white/5">
                  {estimatedFoods.map(food => (
                    <div key={food.id} className="p-3 flex justify-between items-center">
                      <div>
                        <p className="font-bold text-white text-xs">{food.name}</p>
                        <p className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest mt-0.5">
                          {food.grams}g • {food.calories} kcal
                        </p>
                      </div>
                      <button className="text-[10px] font-bold text-fc-crimson uppercase tracking-widest border border-fc-crimson/30 px-2 py-1 rounded-sm hover:bg-fc-crimson/10 transition-colors">
                        Editar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 bg-[#0a0a0a] border border-white/10 rounded-sm p-3">
                <div className="text-center border-r border-white/5">
                  <p className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">TOTAL</p>
                  <p className="font-display font-black text-white">{totalCals}</p>
                </div>
                <div className="text-center border-r border-white/5">
                  <p className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">PRO</p>
                  <p className="font-display font-black text-white">{Math.round(totalPro)}</p>
                </div>
                <div className="text-center border-r border-white/5">
                  <p className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">CARB</p>
                  <p className="font-display font-black text-white">{Math.round(totalCarb)}</p>
                </div>
                <div className="text-center">
                  <p className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">GORD</p>
                  <p className="font-display font-black text-white">{Math.round(totalFat)}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={onClose}
                  className="flex-1 border border-white/20 text-white font-black tracking-widest text-[10px] uppercase rounded-sm hover:bg-white/5 transition-colors"
                >
                  Descartar
                </button>
                <Button 
                  onClick={() => onConfirm(estimatedFoods)} 
                  className="flex-1 h-12 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={16} />
                  <span>Confirmar</span>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
