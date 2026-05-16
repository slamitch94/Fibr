export interface FoodItem {
  id: string;
  fdcId: number;
  name: string;
  brandName?: string;
  fiberPer100g: number;
  servingSizeG?: number;
  source: string;
  cachedAt: string;
}

export interface FoodEntry {
  id: string;
  userId: string;
  foodItemId?: string;
  foodName: string;
  grams: number;
  fiberG: number;
  loggedAt: string;
  timezone: string;
  source: "search" | "recent" | "manual";
  createdAt: string;
}

export interface DailyGoal {
  id: string;
  userId: string;
  fiberGoalG: number;
  effectiveFrom: string;
  isDefaultSeeded: boolean;
}

export interface DaySummary {
  date: string;
  fiberG: number;
  goalFiberG: number;
  remainingFiberG: number;
  streakDays: number;
  entries: FoodEntry[];
}

export interface Suggestion {
  id: string;
  foodItemId: string;
  title: string;
  fiberPer100g: number;
  reason: string;
  score: number;
  shownAt?: string;
  dismissedAt?: string;
  acceptedAt?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  displayName?: string;
  timezone: string;
  createdAt: string;
}

export interface UsdaFoodNutrient {
  nutrientId: number;
  nutrientName: string;
  nutrientNumber: string;
  value: number;
  unitName: string;
}

export interface UsdaSearchResultFood {
  fdcId: number;
  description: string;
  brandName?: string;
  brandOwner?: string;
  foodNutrients: UsdaFoodNutrient[];
  servingSize?: number;
  servingSizeUnit?: string;
}

export interface UsdaSearchResponse {
  foods: UsdaSearchResultFood[];
  totalHits: number;
  currentPage: number;
  totalPages: number;
}
