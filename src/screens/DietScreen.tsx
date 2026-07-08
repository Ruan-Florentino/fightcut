import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { ShieldAlert, CheckCircle2, Utensils, Droplets, Plus, Settings, AlertTriangle, X } from 'lucide-react';
import { SafeImageBackground } from '../components/SafeImageBackground';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/Button';
import { MetabolismCalculator } from './diet/MetabolismCalculator';
import { FoodDatabaseList } from './diet/FoodDatabaseList';
import { PhotoMealEstimator } from './diet/PhotoMealEstimator';
import { MealFood } from '../types';

export function DietScreen() {
  const { profile, metabolism, dietHistory, saveDiet, addMealFood, removeMealFood, addXP } = useAppStore();
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayDiet = dietHistory[today];

  const [showMetabolism, setShowMetabolism] = useState(false);
  const [activeMealId, setActiveMealId] = useState<string | null>(null);
  const [showPhotoEstimator, setShowPhotoEstimator] = useState(false);

  useEffect(() => {
    if (!todayDiet) {
      saveDiet(today, {}); 
    }
  }, [todayDiet, saveDiet, today]);

  if (!profile) return null;
  if (!todayDiet) return null;

  if (!metabolism || showMetabolism) {
    return (
      <div className="pb-8">
        <MetabolismCalculator onComplete={() => setShowMetabolism(false)} />
      </div>
    );
  }

  const { targetCalories = 0, targetProtein = 0, targetCarbs = 0, targetFat = 0, targetWater = 0, deficit = 0 } = metabolism || {};
  const { caloriesConsumed = 0, proteinConsumed = 0, carbsConsumed = 0, fatConsumed = 0, waterConsumed = 0, meals = [] } = todayDiet || {};

  const caloriesLeft = targetCalories - caloriesConsumed;
  const calPercent = targetCalories > 0 ? Math.min(100, Math.round((caloriesConsumed / targetCalories) * 100)) : 0;
  
  const isAggressiveDeficit = deficit > 500;
  
  const handleAddFood = (food: MealFood) => {
    if (activeMealId) {
      addMealFood(today, activeMealId, food);
      setActiveMealId(null);
      addXP(5);
    }
  };

  const handleConfirmPhoto = (foods: MealFood[]) => {
    if (activeMealId) {
      foods.forEach(f => addMealFood(today, activeMealId, f));
      setActiveMealId(null);
      setShowPhotoEstimator(false);
      addXP(15);
    }
  };

  const handleWaterAdd = () => {
    saveDiet(today, { waterConsumed: waterConsumed + 0.5 });
    addXP(2);
  };

  return (
    <div className="space-y-6 pb-20 relative min-h-screen">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=1200&q=80"
          fallbackType="dietCamp"
          className="absolute inset-0"
          overlayOpacity={0.3}
        />
      </div>

      {/* Header */}
      <div className="flex justify-between items-start border-b border-white/5 pb-2 relative z-10">
        <div>
          <h2 className="text-3xl font-display font-black uppercase tracking-tight text-white leading-none mb-1">
            DIETA DO CAMP
          </h2>
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#8e9299] uppercase">
            Bata os macros sem matar sua performance.
          </p>
        </div>
        <button 
          onClick={() => setShowMetabolism(true)}
          className="w-10 h-10 camp-card flex items-center justify-center text-[#8e9299] hover:text-white hover:border-white/30 transition-all"
        >
          <div className="camp-texture-carbon" />
          <Settings size={18} className="relative z-10" />
        </button>
      </div>

      {/* Visual Banner */}
      <div className="w-full h-32 camp-card-rich flex items-end p-5 relative overflow-hidden group">
        <SafeImageBackground
          imageUrl="https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=600&q=80"
          fallbackType="dietCamp"
          className="absolute inset-0"
          overlayOpacity={0.5}
        />
        <div className="relative z-10 w-full">
          <h3 className="font-display font-black text-xl tracking-widest text-white uppercase mb-1 drop-shadow-md">
            COMBUSTÍVEL DO CAMP
          </h3>
          <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-[0.2em] drop-shadow-md">
            Mesa escura, comida simples, foco na missão.
          </p>
        </div>
      </div>

      {/* Fixed Info Alert */}
      <div className="border border-white/5 p-4 rounded-sm flex items-start gap-3 opacity-80">
        <ShieldAlert size={16} className="text-white flex-shrink-0 mt-0.5" />
        <p className="text-[9px] font-bold text-white uppercase tracking-widest leading-relaxed">
          Para preservar gás, força e recuperação, o FightCut recomenda déficit máximo de 500 kcal por dia.
        </p>
      </div>

      {/* Gas Status / Alerts */}
      {isAggressiveDeficit && (
        <div className="camp-card border-fc-crimson/50 bg-fc-crimson/10 p-4 relative overflow-hidden group">
          <div className="camp-texture-stone" />
          <div className="flex items-start gap-3 relative z-10">
            <AlertTriangle size={20} className="text-fc-crimson flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display font-black text-fc-crimson uppercase tracking-widest text-sm mb-1">DÉFICIT AGRESSIVO DETECTADO</h4>
              <p className="text-[9px] font-bold text-fc-crimson/80 uppercase tracking-[0.1em] leading-relaxed">
                Mais de 500 kcal abaixo do gasto diário pode prejudicar sua performance no camp. Ajuste com um profissional.
              </p>
            </div>
          </div>
        </div>
      )}

      {metabolism && (targetCalories < metabolism.bmr) && !isAggressiveDeficit && (
        <div className="camp-card border-fc-crimson/30 bg-fc-crimson/5 p-4 flex items-start gap-3 group">
          <div className="camp-texture-carbon" />
          <AlertTriangle size={20} className="text-fc-crimson flex-shrink-0 relative z-10 mt-0.5" />
          <div className="relative z-10">
            <h4 className="font-display font-black text-fc-crimson uppercase tracking-widest text-sm mb-1">ABAIXO DA BASAL</h4>
            <p className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.1em] leading-relaxed">
              Meta abaixo da basal. Isso pode prejudicar recuperação, força e rendimento.
            </p>
          </div>
        </div>
      )}

      {!isAggressiveDeficit && (!metabolism || targetCalories >= metabolism.bmr) && (
        <div className="camp-card border-[#c9a45c]/30 p-4 flex items-start gap-3 group">
          <div className="camp-texture-carbon" />
          <CheckCircle2 size={20} className="text-[#c9a45c] flex-shrink-0 relative z-10 mt-0.5" />
          <div className="relative z-10">
            <h4 className="font-display font-black text-[#c9a45c] uppercase tracking-widest text-sm mb-1">GÁS PRESERVADO</h4>
            <p className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.1em] leading-relaxed">
              Déficit de {deficit} kcal. Corte seguro.
            </p>
          </div>
        </div>
      )}

      {/* Calories Overview Card */}
      <div className="camp-card border-white/10 p-5 group">
        {/* Background texture line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-fc-crimson to-transparent opacity-50 z-20" />
        <div className="camp-texture-stone" />
        
        <div className="flex justify-between items-end mb-6">
          <div>
            <div className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">CALORIAS RESTANTES</div>
            <div className="flex items-baseline gap-1">
              <span className="font-display font-black text-4xl text-white tracking-tighter leading-none">{Math.max(0, caloriesLeft)}</span>
              <span className="text-xs font-bold text-[#8e9299] uppercase tracking-widest">KCAL</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">CONSUMIDO / META</div>
            <div className="font-display font-black text-white text-lg tracking-tight">
              {caloriesConsumed} <span className="text-[#8e9299]">/ {targetCalories}</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-[#0a0a0a] h-2 rounded-full overflow-hidden border border-white/5 relative">
          <div 
            className={`absolute top-0 left-0 h-full transition-all duration-1000 ${calPercent > 100 ? 'bg-fc-crimson' : 'bg-white'}`}
            style={{ width: `${Math.min(100, calPercent)}%` }}
          />
        </div>
      </div>

      {/* Macros Grid */}
      <div className="grid grid-cols-3 gap-3">
        <div className="camp-card p-3 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] text-[#8e9299] uppercase tracking-[0.15em] font-bold mb-2 relative z-10">PROTEÍNA</div>
          <div className="font-display font-black text-xl text-white leading-none mb-1 relative z-10">
            {Math.round(proteinConsumed)}<span className="text-xs text-[#8e9299]">/{targetProtein}g</span>
          </div>
          <div className="w-full bg-[#070A0F] h-1 rounded-full overflow-hidden relative z-10 border border-white/5">
            <div className="bg-[#c9a45c] h-full" style={{ width: `${targetProtein > 0 ? Math.min(100, (proteinConsumed/targetProtein)*100) : 0}%` }} />
          </div>
        </div>
        <div className="camp-card p-3 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] text-[#8e9299] uppercase tracking-[0.15em] font-bold mb-2 relative z-10">CARBO</div>
          <div className="font-display font-black text-xl text-white leading-none mb-1 relative z-10">
            {Math.round(carbsConsumed)}<span className="text-xs text-[#8e9299]">/{targetCarbs}g</span>
          </div>
          <div className="w-full bg-[#070A0F] h-1 rounded-full overflow-hidden relative z-10 border border-white/5">
            <div className="bg-white h-full" style={{ width: `${targetCarbs > 0 ? Math.min(100, (carbsConsumed/targetCarbs)*100) : 0}%` }} />
          </div>
        </div>
        <div className="camp-card p-3 group">
          <div className="camp-texture-carbon" />
          <div className="text-[8.5px] text-[#8e9299] uppercase tracking-[0.15em] font-bold mb-2 relative z-10">GORDURA</div>
          <div className="font-display font-black text-xl text-white leading-none mb-1 relative z-10">
            {Math.round(fatConsumed)}<span className="text-xs text-[#8e9299]">/{targetFat}g</span>
          </div>
          <div className="w-full bg-[#070A0F] h-1 rounded-full overflow-hidden relative z-10 border border-white/5">
            <div className="bg-fc-crimson h-full" style={{ width: `${targetFat > 0 ? Math.min(100, (fatConsumed/targetFat)*100) : 0}%` }} />
          </div>
        </div>
      </div>

      {/* Water Tracking */}
      <div className="camp-card p-4 flex items-center justify-between group">
        <div className="camp-texture-stone" />
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 rounded-full flex items-center justify-center">
            <Droplets size={20} className="text-blue-500" />
          </div>
          <div>
            <div className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mb-0.5">HIDRATAÇÃO (L)</div>
            <div className="font-display font-black text-xl text-white tracking-tight">
              {waterConsumed.toFixed(1)} <span className="text-[#8e9299] text-sm">/ {targetWater.toFixed(1)}</span>
            </div>
          </div>
        </div>
        <button 
          onClick={handleWaterAdd}
          className="w-10 h-10 bg-[#0a0a0a] border border-white/10 rounded-sm flex items-center justify-center text-white hover:bg-white/10 transition-colors"
        >
          <Plus size={18} />
        </button>
      </div>

      {/* Meals List / Rotina Limpa */}
      <div>
        <div className="camp-card-rich p-4 mb-4 flex items-center justify-between border-l-4 border-l-fc-crimson">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=600&q=80')] opacity-30 bg-cover bg-center grayscale mix-blend-luminosity" />
          <div className="fog-overlay opacity-80" />
          <div className="relative z-10">
            <h3 className="font-display font-black text-white text-lg tracking-widest uppercase mb-1">ROTINA LIMPA</h3>
            <p className="text-[9px] font-bold text-[#8e9299] uppercase tracking-[0.2em]">O camp é repetição. Dieta igual todo dia.</p>
          </div>
          <Utensils size={24} className="text-white/20 relative z-10" />
        </div>
        
        <div className="space-y-3">
          {meals.map(meal => {
            const foods = Array.isArray(meal.foods) ? meal.foods : [];
            const mealCals = foods.reduce((sum: any, f: any) => sum + f.calories, 0);
            return (
              <div key={meal.id} className="camp-card relative overflow-hidden group">
                <div className="camp-texture-carbon" />
                <div className="p-4 bg-[#070A0F]/50 border-b border-white/5 flex justify-between items-center relative z-10">
                  <h4 className="font-display font-black text-white tracking-widest uppercase">{meal.name}</h4>
                  <span className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">{mealCals} KCAL</span>
                </div>
                
                <div className="divide-y divide-white/5 relative z-10">
                  {foods.map((food: any) => (
                    <div key={food.id} className="p-4 flex justify-between items-center">
                      <div>
                        <p className="font-bold text-white text-xs">{food.name}</p>
                        <p className="text-[9px] font-bold text-[#8e9299] uppercase tracking-widest mt-0.5">
                          {food.grams}g • P:{food.protein} C:{food.carbs} G:{food.fat}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-display font-black text-white text-sm">{food.calories}</span>
                        <button 
                          onClick={() => removeMealFood(today, meal.id, food.id)}
                          className="text-[#8e9299] hover:text-fc-crimson p-1"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  <button 
                    onClick={() => setActiveMealId(meal.id)}
                    className="w-full p-4 flex items-center justify-center gap-2 text-[#8e9299] hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Plus size={16} />
                    <span className="text-[10px] font-black uppercase tracking-widest">ADICIONAR COMBUSTÍVEL</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {activeMealId && !showPhotoEstimator && (
        <FoodDatabaseList 
          onAdd={handleAddFood}
          onClose={() => setActiveMealId(null)}
          onOpenPhoto={() => setShowPhotoEstimator(true)}
        />
      )}

      {showPhotoEstimator && (
        <PhotoMealEstimator 
          onConfirm={handleConfirmPhoto}
          onClose={() => {
            setShowPhotoEstimator(false);
            setActiveMealId(null);
          }}
        />
      )}
    </div>
  );
}
