import React, { useState, useMemo, useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Search, Plus, X, Camera, Save } from 'lucide-react';
import { FoodItem, MealFood } from '../../types';
import { Button } from '../../components/Button';
import { normalizeFoodText } from '../../utils/text';
import { foodService } from '../../services/foodService';
import { ManualFoodForm } from './ManualFoodForm';

export function FoodDatabaseList({ 
  onAdd, 
  onClose,
  onOpenPhoto 
}: { 
  onAdd: (food: MealFood) => void, 
  onClose: () => void,
  onOpenPhoto: () => void
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [grams, setGrams] = useState<number>(100);
  const [isAddingManual, setIsAddingManual] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm), 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredFoods = useMemo(() => {
    return foodService.searchFoods(debouncedSearch);
  }, [debouncedSearch]);

  const handleAdd = () => {
    if (!selectedFood) return;
    
    const multiplier = grams / 100;
    
    const mealFood: MealFood = {
      id: Math.random().toString(36).substr(2, 9),
      foodId: selectedFood.id,
      name: selectedFood.name,
      grams,
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier * 10) / 10,
      carbs: Math.round(selectedFood.carbs * multiplier * 10) / 10,
      fat: Math.round(selectedFood.fat * multiplier * 10) / 10,
    };
    
    onAdd(mealFood);
  };

  if (selectedFood) {
    const multiplier = grams / 100;
    return (
      <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="bg-[#0B0F14] border border-white/5 w-full max-w-sm rounded-sm p-5 space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay pointer-events-none" />
          <div className="flex justify-between items-start relative z-10">
            <div>
              <h3 className="font-display font-black text-xl text-white uppercase leading-tight">{selectedFood.name}</h3>
              <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mt-1">
                {selectedFood.source ? `FONTE: ${selectedFood.source.toUpperCase()}` : selectedFood.category.toUpperCase()}
              </p>
            </div>
            <button onClick={() => setSelectedFood(null)} className="text-[#8e9299] hover:text-white flex-shrink-0 ml-4">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest flex justify-between">
                <span>Quantidade (g/ml)</span>
                <span className="text-white font-black">{grams}</span>
              </label>
              <input 
                type="range" 
                min="10" 
                max="500" 
                step="10"
                value={grams}
                onChange={(e) => setGrams(Number(e.target.value))}
                className="w-full accent-fc-crimson"
              />
              <div className="flex gap-2 pt-2">
                {[50, 100, 150, 200].map(preset => (
                  <button 
                    key={preset}
                    onClick={() => setGrams(preset)}
                    className={`flex-1 border py-2 rounded-sm text-[10px] font-bold uppercase transition-colors ${grams === preset ? 'bg-fc-crimson border-fc-crimson text-white' : 'bg-[#0a0a0a] border-white/10 text-[#8e9299] hover:bg-white/5 hover:text-white'}`}
                  >
                    {preset}g
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-4 border-t border-white/5">
              <div className="text-center">
                <div className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">KCAL</div>
                <div className="font-display font-black text-white">{Math.round(selectedFood.calories * multiplier)}</div>
              </div>
              <div className="text-center">
                <div className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">PRO</div>
                <div className="font-display font-black text-white">{(selectedFood.protein * multiplier).toFixed(1)}g</div>
              </div>
              <div className="text-center">
                <div className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">CARB</div>
                <div className="font-display font-black text-white">{(selectedFood.carbs * multiplier).toFixed(1)}g</div>
              </div>
              <div className="text-center">
                <div className="text-[8px] font-bold text-[#8e9299] uppercase tracking-widest mb-1">GORD</div>
                <div className="font-display font-black text-white">{(selectedFood.fat * multiplier).toFixed(1)}g</div>
              </div>
            </div>
          </div>

          <Button onClick={handleAdd} className="w-full h-12">
            Adicionar
          </Button>
        </div>
      </div>
    );
  }

  if (isAddingManual) {
    return (
      <ManualFoodForm 
        onClose={() => setIsAddingManual(false)} 
        onAdded={(food) => {
          setIsAddingManual(false);
          // Set search term to easily find the new food, or select it directly
          setSearchTerm(food.name);
          setSelectedFood(food);
          setGrams(100);
        }} 
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col items-center justify-start pt-20 p-4">
      <div className="w-full max-w-md space-y-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display font-black text-2xl text-white uppercase tracking-tight">Banco de Alimentos</h2>
          <button onClick={onClose} className="text-[#8e9299] hover:text-white p-2 bg-[#0B0F14] rounded-full border border-white/10">
            <X size={20} />
          </button>
        </div>

        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e9299]" />
          <input 
            type="text" 
            placeholder="BUSCAR ALIMENTO SEM ACENTO..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0B0F14] border border-white/20 rounded-sm py-4 pl-12 pr-10 text-white text-sm font-bold placeholder:text-[#8e9299]/50 focus:border-fc-crimson outline-none transition-colors"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8e9299] hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <button 
            onClick={onOpenPhoto}
            className="flex-1 bg-fc-crimson/10 border border-fc-crimson/30 rounded-sm py-3 flex items-center justify-center gap-2 text-fc-crimson hover:bg-fc-crimson/20 transition-colors"
          >
            <Camera size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">IA POR FOTO</span>
          </button>
          <button 
            onClick={() => setIsAddingManual(true)}
            className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-sm py-3 flex items-center justify-center gap-2 text-white hover:bg-white/5 transition-colors"
          >
            <Plus size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">CRIAR MANUAL</span>
          </button>
        </div>

        <div className="bg-[#0B0F14] border border-white/5 rounded-sm overflow-hidden mt-4 relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10 mix-blend-overlay pointer-events-none" />
          <div className="max-h-[50vh] overflow-y-auto divide-y divide-white/5 relative z-10">
            {filteredFoods.map(food => (
              <button 
                key={food.id}
                onClick={() => { setSelectedFood(food); setGrams(100); }}
                className="w-full text-left p-4 hover:bg-white/5 transition-colors flex justify-between items-center group"
              >
                <div>
                  <h4 className="font-bold text-white text-sm leading-tight">{food.name}</h4>
                  <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mt-1">
                    {food.source && `FONTE: ${food.source.toUpperCase()}`}
                  </p>
                  <p className="text-[11px] font-bold text-[#8e9299] uppercase tracking-widest mt-2">
                    <span className="text-white">100g • {food.calories} KCAL</span>
                  </p>
                  <p className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest mt-1">
                    P: {food.protein}g • C: {food.carbs}g • G: {food.fat}g
                  </p>
                </div>
                <div className="bg-[#0a0a0a] p-2 rounded-sm border border-white/10 text-[#8e9299] group-hover:bg-white group-hover:text-black group-hover:border-white transition-all ml-4">
                  <Plus size={16} />
                </div>
              </button>
            ))}
            {filteredFoods.length === 0 && (
              <div className="p-8 text-center text-[#8e9299]">
                <p className="text-xs font-bold uppercase tracking-widest">Nenhum alimento encontrado</p>
                <p className="text-[10px] uppercase tracking-widest mt-2 opacity-50">Tente buscar por nome genérico</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
