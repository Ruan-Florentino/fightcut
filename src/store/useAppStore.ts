import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState, UserProfile, MetabolismStats, FoodItem, MealFood, TrainingSession, DietDay } from '../types';
import { format } from 'date-fns';
import { DEFAULT_FOODS } from '../data/foods';

const initialGamification = {
  xp: 0,
  level: 1,
  streak: 0,
  totalMissionsCompleted: 0,
  perfectDays: 0,
  badges: [],
};

const createInitialDietDay = (): DietDay => ({
  waterConsumed: 0,
  caloriesConsumed: 0,
  proteinConsumed: 0,
  carbsConsumed: 0,
  fatConsumed: 0,
  adherence: 0,
  meals: [
    { id: 'm1', name: 'Café da Manhã', foods: [] },
    { id: 'm2', name: 'Almoço', foods: [] },
    { id: 'm3', name: 'Pré-Treino', foods: [] },
    { id: 'm4', name: 'Pós-Treino', foods: [] },
    { id: 'm5', name: 'Jantar', foods: [] },
  ]
});

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      hasOnboarded: false,
      isPro: false,
      profile: null,
      metabolism: null,
      dailyMissions: {},
      checkIns: {},
      dietHistory: {},
      trainingHistory: {},
      gamification: initialGamification,
      foodDatabase: DEFAULT_FOODS,

      completeOnboarding: (profile) => set({ hasOnboarded: true, profile }),
      
      updateProfile: (updates) => set((state) => ({
        profile: state.profile ? { ...state.profile, ...updates } : null
      })),

      updateMetabolism: (stats) => set({ metabolism: stats }),

      updateWeight: (date, weight, notes = '') => set((state) => {
        const profile = state.profile ? { ...state.profile, currentWeight: weight } : null;
        return {
          profile,
          checkIns: {
            ...state.checkIns,
            [date]: { date, weight, notes }
          }
        };
      }),

      toggleMission: (date, missionId) => set((state) => {
        const todayStr = format(new Date(), 'yyyy-MM-dd');
        const defaultMissions = [
          { id: `weight-${todayStr}`, title: 'Peso em jejum', type: 'weight' as const, completed: false, xp: 15 },
          { id: `cardio-${todayStr}`, title: 'Cardio de corte', type: 'cardio' as const, completed: false, xp: 25 },
          { id: `water-${todayStr}`, title: 'Água do dia', type: 'water' as const, completed: false, xp: 20 },
          { id: `diet-${todayStr}`, title: 'Dieta batida', type: 'diet' as const, completed: false, xp: 25 },
          { id: `strength-${todayStr}`, title: 'Treino de luta', type: 'strength' as const, completed: false, xp: 25 },
          { id: `recovery-${todayStr}`, title: 'Recuperação', type: 'recovery' as const, completed: false, xp: 25 },
        ];
        
        const missions = state.dailyMissions[date] || defaultMissions;
        let earnedXp = 0;
        let isNowPerfect = false;

        const newMissions = missions.map(m => {
          if (m.id === missionId) {
            if (!m.completed) earnedXp = m.xp;
            return { ...m, completed: !m.completed };
          }
          return m;
        });

        // Check for perfect day
        const allCompleted = newMissions.every(m => m.completed);
        const previouslyCompleted = missions.every(m => m.completed);
        
        if (allCompleted && !previouslyCompleted) {
          earnedXp += 100; // Perfect day bonus
          isNowPerfect = true;
        }

        const newGamification = {
          ...state.gamification,
          xp: state.gamification.xp + earnedXp,
          totalMissionsCompleted: state.gamification.totalMissionsCompleted + (earnedXp > 0 ? 1 : 0),
          perfectDays: state.gamification.perfectDays + (isNowPerfect ? 1 : 0),
        };

        return {
          dailyMissions: {
            ...state.dailyMissions,
            [date]: newMissions
          },
          gamification: newGamification
        };
      }),

      saveDiet: (date, diet) => set((state) => {
        const existing = state.dietHistory[date] || createInitialDietDay();
        return { dietHistory: { ...state.dietHistory, [date]: { ...existing, ...diet } } };
      }),

      addMealFood: (date, mealId, food) => set((state) => {
        const day = state.dietHistory[date] || createInitialDietDay();
        const newMeals = day.meals.map(m => m.id === mealId ? { ...m, foods: [...m.foods, food] } : m);
        return {
          dietHistory: {
            ...state.dietHistory,
            [date]: {
              ...day,
              meals: newMeals,
              caloriesConsumed: day.caloriesConsumed + food.calories,
              proteinConsumed: day.proteinConsumed + food.protein,
              carbsConsumed: day.carbsConsumed + food.carbs,
              fatConsumed: day.fatConsumed + food.fat,
            }
          }
        };
      }),

      removeMealFood: (date, mealId, foodId) => set((state) => {
        const day = state.dietHistory[date];
        if (!day) return state;

        let removedFood: MealFood | null = null;
        const newMeals = day.meals.map(m => {
          if (m.id === mealId) {
             const food = m.foods.find(f => f.id === foodId);
             if (food) removedFood = food;
             return { ...m, foods: m.foods.filter(f => f.id !== foodId) };
          }
          return m;
        });

        if (!removedFood) return state;

        return {
          dietHistory: {
            ...state.dietHistory,
            [date]: {
              ...day,
              meals: newMeals,
              caloriesConsumed: Math.max(0, day.caloriesConsumed - removedFood.calories),
              proteinConsumed: Math.max(0, day.proteinConsumed - removedFood.protein),
              carbsConsumed: Math.max(0, day.carbsConsumed - removedFood.carbs),
              fatConsumed: Math.max(0, day.fatConsumed - removedFood.fat),
            }
          }
        };
      }),

      saveTrainingSession: (date, session) => set((state) => {
        const day = state.trainingHistory[date] || { sessions: [] };
        const sessions = Array.isArray(day.sessions) ? day.sessions : [];
        const existingIdx = sessions.findIndex((s: any) => s.id === session.id);
        let newSessions = [...sessions];
        if (existingIdx >= 0) {
          newSessions[existingIdx] = session;
        } else {
          newSessions.push(session);
        }

        return {
          trainingHistory: {
            ...state.trainingHistory,
            [date]: { sessions: newSessions }
          }
        };
      }),

      removeTrainingSession: (date, sessionId) => set((state) => {
        const day = state.trainingHistory[date];
        if (!day) return state;
        const sessions = Array.isArray(day.sessions) ? day.sessions : [];
        return {
          trainingHistory: {
            ...state.trainingHistory,
            [date]: { sessions: sessions.filter((s: any) => s.id !== sessionId) }
          }
        };
      }),

      addCustomFood: (food) => set((state) => ({
        foodDatabase: [...state.foodDatabase, food]
      })),

      addXP: (amount) => set((state) => ({
        gamification: {
          ...state.gamification,
          xp: Math.max(0, state.gamification.xp + amount)
        }
      })),

      setPro: () => set({ isPro: true }),
      
      resetApp: () => set({ 
        hasOnboarded: false, 
        isPro: false,
        profile: null,
        metabolism: null,
        dailyMissions: {},
        checkIns: {},
        dietHistory: {},
        trainingHistory: {},
        gamification: initialGamification 
      })
    }),
    {
      name: 'fightcut-storage',
      merge: (persistedState: any, currentState: AppState) => {
        // Merge food databases ensuring new default foods are always available
        // while preserving user's custom foods
        const mergedFoods = new Map();
        
        // Add current defaults first
        DEFAULT_FOODS.forEach(food => {
          mergedFoods.set(food.id, food);
        });

        // Add user's persisted foods (overriding/adding)
        if (persistedState.foodDatabase) {
          persistedState.foodDatabase.forEach((food: FoodItem) => {
            // Keep custom foods or override defaults if user modified them
            mergedFoods.set(food.id, food);
          });
        }

        return {
          ...currentState,
          ...persistedState,
          foodDatabase: Array.from(mergedFoods.values())
        };
      }
    }
  )
);
