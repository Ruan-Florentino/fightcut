export type Sport = "MMA" | "Jiu-jitsu" | "No-gi" | "Wrestling" | "Boxe" | "Muay Thai" | "Sambo" | "Karatê" | "Outro";
export type Intensity = "Leve" | "Moderado" | "Intenso" | "Guerra";
export type ActivityLevel = "Sedentário" | "Leve" | "Moderado" | "Alto" | "Atleta";
export type Sex = "Homem" | "Mulher";

export interface UserProfile {
  name: string;
  sport: Sport;
  currentWeight: number;
  targetWeight: number;
  weighInDate: string; // YYYY-MM-DD
  fightTrainingsPerWeek: number;
  cardiosPerWeek: number;
  intensity: Intensity;
  startDate: string; // ISO string
  age?: number;
  sex?: Sex;
  height?: number; // cm
  activityLevel?: ActivityLevel;
}

export interface MetabolismStats {
  bmr: number;
  tdee: number;
  safeCutCalories: number;
  targetCalories: number;
  targetProtein: number;
  targetCarbs: number;
  targetFat: number;
  targetWater: number;
  deficit: number;
}

export interface FoodItem {
  id: string;
  name: string;
  calories: number; // per 100g
  protein: number;  // per 100g
  carbs: number;    // per 100g
  fat: number;      // per 100g
  category: string;
  source?: string;
}

export interface MealFood {
  id: string; // Unique instance id
  foodId: string;
  name: string;
  grams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealEntry {
  id: string;
  name: string;
  foods: MealFood[];
}

export interface DailyMission {
  id: string;
  title: string;
  type: "weight" | "cardio" | "water" | "diet" | "strength" | "recovery";
  completed: boolean;
  xp: number;
}

export interface DietDay {
  waterConsumed: number;
  meals: MealEntry[];
  caloriesConsumed: number;
  proteinConsumed: number;
  carbsConsumed: number;
  fatConsumed: number;
  adherence: number;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: number; // kg
}

export interface TrainingSession {
  id: string;
  type: string;
  duration: number; // minutes
  intensity: Intensity;
  rounds?: number;
  
  // Musculação
  muscleGroup?: string;
  exercises?: Exercise[];
  
  // CrossFit
  wodType?: string;
  time?: string;
  totalReps?: number;
  
  // Cardio
  cardioType?: string;
  distance?: number;
  pace?: string;
  
  calories?: number;
  feeling: "inteiro" | "cansado" | "quebrado" | "morto";
  notes: string;
}

export interface TrainingDay {
  sessions: TrainingSession[];
}

export interface CheckIn {
  date: string; // YYYY-MM-DD
  weight: number;
  notes: string;
}

export interface Gamification {
  xp: number;
  level: number;
  streak: number;
  totalMissionsCompleted: number;
  perfectDays: number;
  badges: string[];
}

export interface AppState {
  hasOnboarded: boolean;
  isPro: boolean;
  profile: UserProfile | null;
  metabolism: MetabolismStats | null;
  dailyMissions: Record<string, DailyMission[]>; // Keyed by YYYY-MM-DD
  checkIns: Record<string, CheckIn>; // Keyed by YYYY-MM-DD
  dietHistory: Record<string, DietDay>;
  trainingHistory: Record<string, TrainingDay>;
  gamification: Gamification;
  foodDatabase: FoodItem[];
  
  // Actions
  completeOnboarding: (profile: UserProfile) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  updateMetabolism: (stats: MetabolismStats) => void;
  updateWeight: (date: string, weight: number, notes?: string) => void;
  toggleMission: (date: string, missionId: string) => void;
  saveDiet: (date: string, diet: Partial<DietDay>) => void;
  addMealFood: (date: string, mealId: string, food: MealFood) => void;
  removeMealFood: (date: string, mealId: string, foodId: string) => void;
  saveTrainingSession: (date: string, session: TrainingSession) => void;
  removeTrainingSession: (date: string, sessionId: string) => void;
  addCustomFood: (food: FoodItem) => void;
  addXP: (amount: number) => void;
  setPro: () => void;
  resetApp: () => void;
}
