import { create } from "zustand";
import type { FoodEntry, FoodItem, Suggestion } from "../types";
import { DEFAULT_FIBER_GOAL_G, HIGH_FIBER_FOODS } from "../utils/constants";
import { calculateFiber } from "../utils/fiber";

interface FiberState {
  entries: FoodEntry[];
  goalFiberG: number;
  streakDays: number;
  suggestions: Suggestion[];
  recentFoods: FoodItem[];

  addEntry: (food: FoodItem, grams: number) => void;
  removeEntry: (id: string) => void;
  setGoal: (grams: number) => void;
  getTodayFiber: () => number;
  getTodayEntries: () => FoodEntry[];
  refreshSuggestions: () => void;
  checkAndUpdateStreak: () => void;
}

function getLocalDateString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export const useFiberStore = create<FiberState>((set, get) => ({
  entries: [],
  goalFiberG: DEFAULT_FIBER_GOAL_G,
  streakDays: 0,
  suggestions: [],
  recentFoods: [],

  addEntry: (food, grams) => {
    const fiberG = calculateFiber(food.fiberPer100g, grams);
    const entry: FoodEntry = {
      id: generateId(),
      userId: "",
      foodItemId: food.id,
      foodName: food.name,
      grams,
      fiberG,
      loggedAt: new Date().toISOString(),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      source: "search",
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const alreadyRecent = state.recentFoods.some((f) => f.id === food.id);
      const updatedRecent = alreadyRecent
        ? state.recentFoods
        : [food, ...state.recentFoods].slice(0, 20);

      return {
        entries: [entry, ...state.entries],
        recentFoods: updatedRecent,
      };
    });

    get().checkAndUpdateStreak();
  },

  removeEntry: (id) => {
    set((state) => ({
      entries: state.entries.filter((e) => e.id !== id),
    }));
  },

  setGoal: (grams) => set({ goalFiberG: grams }),

  getTodayFiber: () => {
    const today = getLocalDateString();
    return get()
      .entries.filter((e) => e.loggedAt.startsWith(today))
      .reduce((sum, e) => sum + e.fiberG, 0);
  },

  getTodayEntries: () => {
    const today = getLocalDateString();
    return get().entries.filter((e) => e.loggedAt.startsWith(today));
  },

  refreshSuggestions: () => {
    const { entries } = get();
    const loggedNames = new Set(
      entries
        .filter((e) => {
          const entryDate = new Date(e.loggedAt);
          const weekAgo = new Date();
          weekAgo.setDate(weekAgo.getDate() - 7);
          return entryDate > weekAgo;
        })
        .map((e) => e.foodName.toLowerCase())
    );

    const candidates = HIGH_FIBER_FOODS.filter(
      (food) => !loggedNames.has(food.name.toLowerCase())
    )
      .sort((a, b) => b.fiberPer100g - a.fiberPer100g)
      .slice(0, 5);

    const suggestions: Suggestion[] = candidates.map((food, i) => ({
      id: generateId(),
      foodItemId: `builtin-${i}`,
      title: `${food.emoji} ${food.name}`,
      fiberPer100g: food.fiberPer100g,
      reason: `${food.fiberPer100g}g fiber per 100g — not logged recently`,
      score: food.fiberPer100g / 35,
    }));

    set({ suggestions });
  },

  checkAndUpdateStreak: () => {
    const { entries, goalFiberG } = get();
    let streak = 0;
    const today = new Date();

    for (let i = 0; i < 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dateStr = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, "0")}-${String(checkDate.getDate()).padStart(2, "0")}`;

      const dayFiber = entries
        .filter((e) => e.loggedAt.startsWith(dateStr))
        .reduce((sum, e) => sum + e.fiberG, 0);

      if (dayFiber >= goalFiberG) {
        streak++;
      } else if (i > 0) {
        break;
      } else {
        break;
      }
    }

    set({ streakDays: streak });
  },
}));
