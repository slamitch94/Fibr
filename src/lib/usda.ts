import { USDA_API_BASE, FIBER_NUTRIENT_NUMBER } from "../utils/constants";
import type { UsdaSearchResponse, UsdaSearchResultFood } from "../types";

const API_KEY = process.env.EXPO_PUBLIC_USDA_API_KEY ?? "";

export async function searchFoods(query: string): Promise<UsdaSearchResultFood[]> {
  if (!query.trim()) return [];

  const url = `${USDA_API_BASE}/foods/search?api_key=${API_KEY}&query=${encodeURIComponent(query)}&pageSize=15&dataType=Foundation,SR%20Legacy&sortBy=dataType.keyword&sortOrder=asc`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`USDA API error: ${res.status} ${res.statusText}`);
  }

  const data: UsdaSearchResponse = await res.json();

  return data.foods.filter((food) => {
    const hasFiber = food.foodNutrients.some(
      (n) => n.nutrientNumber === FIBER_NUTRIENT_NUMBER && n.value > 0
    );
    return hasFiber;
  });
}

export async function getFoodDetails(fdcId: number): Promise<UsdaSearchResultFood | null> {
  const url = `${USDA_API_BASE}/food/${fdcId}?api_key=${API_KEY}`;

  const res = await fetch(url);
  if (!res.ok) return null;

  return res.json();
}
