import type { UsdaSearchResultFood, FoodItem } from "../types";
import { FIBER_NUTRIENT_NUMBER } from "./constants";

export function extractFiberPer100g(food: UsdaSearchResultFood): number {
  const fiberNutrient = food.foodNutrients.find(
    (n) => n.nutrientNumber === FIBER_NUTRIENT_NUMBER
  );

  if (!fiberNutrient) return 0;

  if (
    food.servingSize &&
    food.servingSizeUnit?.toLowerCase() === "g" &&
    food.servingSize !== 100
  ) {
    return (fiberNutrient.value / food.servingSize) * 100;
  }

  return fiberNutrient.value;
}

export function calculateFiber(fiberPer100g: number, grams: number): number {
  return (fiberPer100g * grams) / 100;
}

export function formatFiber(grams: number): string {
  return `${grams.toFixed(1)}g`;
}

export function fiberProgress(consumed: number, goal: number): number {
  if (goal <= 0) return 0;
  return Math.min(consumed / goal, 1);
}

export function usdaFoodToFoodItem(food: UsdaSearchResultFood): FoodItem {
  return {
    id: `usda-${food.fdcId}`,
    fdcId: food.fdcId,
    name: food.description,
    brandName: food.brandName || food.brandOwner,
    fiberPer100g: extractFiberPer100g(food),
    servingSizeG: food.servingSize,
    source: "USDA FoodData Central",
    cachedAt: new Date().toISOString(),
  };
}
