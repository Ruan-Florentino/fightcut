import { FoodItem } from '../types';

const TACO_DB: FoodItem[] = [
  { id: 't1', name: 'Arroz branco cozido', calories: 130, protein: 2.5, carbs: 28.1, fat: 0.2, category: 'Carboidrato', source: 'TACO' },
  { id: 't2', name: 'Feijão carioca cozido', calories: 76, protein: 4.8, carbs: 13.6, fat: 0.5, category: 'Carboidrato', source: 'TACO' },
  { id: 't3', name: 'Frango peito sem pele grelhado', calories: 159, protein: 32, carbs: 0, fat: 2.5, category: 'Proteína', source: 'TACO' },
  { id: 't4', name: 'Carne bovina patinho sem gordura cru', calories: 133, protein: 21.7, carbs: 0, fat: 4.5, category: 'Proteína', source: 'TACO' },
  { id: 't5', name: 'Ovo de galinha inteiro cozido', calories: 146, protein: 13.3, carbs: 0.6, fat: 9.5, category: 'Proteína/Gordura', source: 'TACO' },
  { id: 't6', name: 'Pão francês', calories: 300, protein: 8, carbs: 58.6, fat: 3.1, category: 'Carboidrato', source: 'TACO' },
  { id: 't7', name: 'Batata inglesa cozida', calories: 52, protein: 1.2, carbs: 11.9, fat: 0.1, category: 'Carboidrato', source: 'TACO' },
  { id: 't8', name: 'Batata doce cozida', calories: 77, protein: 0.6, carbs: 18.4, fat: 0.1, category: 'Carboidrato', source: 'TACO' },
  { id: 't9', name: 'Aveia em flocos', calories: 394, protein: 13.9, carbs: 66.6, fat: 8.5, category: 'Carboidrato', source: 'TACO' },
  { id: 't10', name: 'Leite de vaca integral', calories: 58, protein: 3.3, carbs: 4.6, fat: 3.0, category: 'Proteína/Gordura', source: 'TACO' },
  { id: 't11', name: 'Macarrão de trigo cru', calories: 371, protein: 10, carbs: 77.9, fat: 1.3, category: 'Carboidrato', source: 'TACO' },
];

const TBCA_DB: FoodItem[] = [
  { id: 'tb1', name: 'Açúcar cristal', calories: 400, protein: 0, carbs: 100, fat: 0, category: 'Carboidrato', source: 'TBCA' },
  { id: 'tb2', name: 'Café infusão 10%', calories: 1, protein: 0.1, carbs: 0, fat: 0, category: 'Bebida', source: 'TBCA' },
  { id: 'tb3', name: 'Tapioca', calories: 336, protein: 0.1, carbs: 83.1, fat: 0.1, category: 'Carboidrato', source: 'TBCA' },
  { id: 'tb4', name: 'Tilápia filé assado', calories: 128, protein: 26.2, carbs: 0, fat: 2.6, category: 'Proteína', source: 'TBCA' },
  { id: 'tb5', name: 'Azeite de Oliva extra virgem', calories: 884, protein: 0, carbs: 0, fat: 100, category: 'Gordura', source: 'TBCA' },
  { id: 'tb6', name: 'Banana prata crua', calories: 98, protein: 1.3, carbs: 26.0, fat: 0.1, category: 'Carboidrato', source: 'TBCA' },
  { id: 'tb7', name: 'Pasta de amendoim', calories: 606, protein: 26.9, carbs: 19.3, fat: 49.3, category: 'Gordura', source: 'TBCA' },
  { id: 'tb8', name: 'Pão de forma tradicional', calories: 247, protein: 8.5, carbs: 46.8, fat: 2.8, category: 'Carboidrato', source: 'TBCA' },
  { id: 'tb9', name: 'Manteiga com sal', calories: 717, protein: 0.9, carbs: 0.1, fat: 81.1, category: 'Gordura', source: 'TBCA' },
];

const BRANDS_DB: FoodItem[] = [
  { id: 'b1', name: 'Whey Protein Concentrado (Growth)', calories: 400, protein: 80, carbs: 10, fat: 5, category: 'Proteína', source: 'Marcas' },
  { id: 'b2', name: 'Whey Protein Isolado (Max Titanium)', calories: 370, protein: 90, carbs: 2, fat: 0.5, category: 'Proteína', source: 'Marcas' },
  { id: 'b3', name: 'Iogurte Natural Integral (Nestlé)', calories: 62, protein: 3.4, carbs: 4.8, fat: 3.2, category: 'Proteína/Gordura', source: 'Marcas' },
  { id: 'b4', name: 'Pão de Queijo congelado assado', calories: 341, protein: 6.8, carbs: 37.1, fat: 18.5, category: 'Carboidrato/Gordura', source: 'Marcas' },
  { id: 'b5', name: 'Coca-Cola Zero', calories: 0, protein: 0, carbs: 0, fat: 0, category: 'Bebida', source: 'Marcas' },
  { id: 'b6', name: 'Crepioca (Goma + Ovo)', calories: 190, protein: 7.2, carbs: 20, fat: 5.4, category: 'Misto', source: 'Marcas' },
];

// Combine and remove obvious exact name duplicates if any (simple approach)
const allFoods = [...TACO_DB, ...TBCA_DB, ...BRANDS_DB];
const uniqueFoodsMap = new Map<string, FoodItem>();

allFoods.forEach(food => {
  const normalizedKey = food.name.toLowerCase().trim();
  if (!uniqueFoodsMap.has(normalizedKey)) {
    uniqueFoodsMap.set(normalizedKey, food);
  }
});

export const DEFAULT_FOODS: FoodItem[] = Array.from(uniqueFoodsMap.values());
