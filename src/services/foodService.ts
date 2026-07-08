import { FoodItem } from '../types';
import { extendedFoodDatabase } from '../data/foodDatabase';
import { normalizeFoodText } from '../utils/text';
import { useAppStore } from '../store/useAppStore';

export const foodService = {
  searchFoods: (query: string): FoodItem[] => {
    // 1. Get custom foods from store
    const customFoods = useAppStore.getState().foodDatabase || [];
    
    // 2. Combine with static huge DB
    // To avoid duplication, we prioritize custom foods if they have same names
    // But for a simple approach, just concat and deduplicate
    
    const uniqueMap = new Map<string, FoodItem>();
    
    extendedFoodDatabase.forEach(f => uniqueMap.set(f.id, f));
    customFoods.forEach(f => uniqueMap.set(f.id, f)); // custom overrides
    
    const allFoods = Array.from(uniqueMap.values());
    
    if (!query || !query.trim()) {
      // return a default small set if no query, or maybe just the first 50
      return allFoods.slice(0, 50);
    }
    
    const normalizedQuery = normalizeFoodText(query);
    const searchTerms = normalizedQuery.split(' ');
    
    const results = allFoods.filter(f => {
      const normalizedName = normalizeFoodText(f.name);
      return searchTerms.every(term => normalizedName.includes(term));
    });
    
    // Sort logic: exact matches first, then shorter names, then by source (Custom > TACO > TBCA > others)
    results.sort((a, b) => {
      const nA = normalizeFoodText(a.name);
      const nB = normalizeFoodText(b.name);
      
      const exactA = nA === normalizedQuery;
      const exactB = nB === normalizedQuery;
      if (exactA && !exactB) return -1;
      if (!exactA && exactB) return 1;
      
      // if one starts with the query, prioritize
      const startsA = nA.startsWith(normalizedQuery);
      const startsB = nB.startsWith(normalizedQuery);
      if (startsA && !startsB) return -1;
      if (!startsA && startsB) return 1;
      
      // shorter name wins
      if (a.name.length !== b.name.length) {
        return a.name.length - b.name.length;
      }
      
      return 0;
    });
    
    return results.slice(0, 50); // limit to top 50
  },
  
  getFoodById: (id: string): FoodItem | undefined => {
    const customFoods = useAppStore.getState().foodDatabase || [];
    const uniqueMap = new Map<string, FoodItem>();
    extendedFoodDatabase.forEach(f => uniqueMap.set(f.id, f));
    customFoods.forEach(f => uniqueMap.set(f.id, f));
    return uniqueMap.get(id);
  },
  
  addCustomFood: (food: Omit<FoodItem, 'id'>) => {
    const newFood: FoodItem = {
      ...food,
      id: `custom_${Date.now()}`
    };
    useAppStore.getState().addCustomFood(newFood);
  }
};
