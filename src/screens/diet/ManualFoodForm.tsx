import React, { useState } from 'react';
import { X, Save } from 'lucide-react';
import { FoodItem } from '../../types';
import { Button } from '../../components/Button';
import { foodService } from '../../services/foodService';

export function ManualFoodForm({ 
  onClose,
  onAdded
}: { 
  onClose: () => void,
  onAdded: (food: FoodItem) => void
}) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Outro');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');

  const handleSave = () => {
    if (!name.trim()) return;

    const newFood: Omit<FoodItem, 'id'> = {
      name,
      category,
      calories: Number(calories) || 0,
      protein: Number(protein) || 0,
      carbs: Number(carbs) || 0,
      fat: Number(fat) || 0,
      source: 'Personalizado'
    };

    foodService.addCustomFood(newFood);
    
    // Create the full object to return
    const addedFood = { ...newFood, id: `custom_${Date.now()}` };
    onAdded(addedFood);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0B0F14] border border-white/5 w-full max-w-sm rounded-sm p-5 space-y-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')] opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="flex justify-between items-center relative z-10">
          <h3 className="font-display font-black text-xl text-white uppercase">CRIAR MANUAL</h3>
          <button onClick={onClose} className="text-[#8e9299] hover:text-white">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Nome do Alimento</label>
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: Arroz da Avó"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm py-3 px-4 text-white placeholder:text-[#8e9299]/50 outline-none focus:border-fc-crimson"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Kcal / 100g</label>
              <input 
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                placeholder="0"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm py-3 px-4 text-white placeholder:text-[#8e9299]/50 outline-none focus:border-fc-crimson"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Proteína / 100g</label>
              <input 
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                placeholder="0"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm py-3 px-4 text-white placeholder:text-[#8e9299]/50 outline-none focus:border-fc-crimson"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Carbo / 100g</label>
              <input 
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                placeholder="0"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm py-3 px-4 text-white placeholder:text-[#8e9299]/50 outline-none focus:border-fc-crimson"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#8e9299] uppercase tracking-widest">Gordura / 100g</label>
              <input 
                type="number"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                placeholder="0"
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-sm py-3 px-4 text-white placeholder:text-[#8e9299]/50 outline-none focus:border-fc-crimson"
              />
            </div>
          </div>
        </div>

        <Button onClick={handleSave} className="w-full h-12 flex items-center justify-center gap-2">
          <Save size={18} />
          Salvar Alimento
        </Button>
      </div>
    </div>
  );
}
