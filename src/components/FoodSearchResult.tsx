import React from "react";
import { View, Text, Pressable } from "react-native";
import type { FoodItem } from "../types";

interface FoodSearchResultProps {
  food: FoodItem;
  onSelect: (food: FoodItem) => void;
}

export function FoodSearchResult({ food, onSelect }: FoodSearchResultProps) {
  return (
    <Pressable
      onPress={() => onSelect(food)}
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 14,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: "#f3f4f6",
      }}
    >
      <View style={{ flex: 1, marginRight: 12 }}>
        <Text style={{ fontSize: 15, fontWeight: "600", color: "#1f2937" }} numberOfLines={2}>
          {food.name}
        </Text>
        {food.brandName && (
          <Text style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
            {food.brandName}
          </Text>
        )}
      </View>
      <View style={{ alignItems: "flex-end" }}>
        <Text style={{ fontSize: 15, fontWeight: "700", color: "#10b981" }}>
          {food.fiberPer100g.toFixed(1)}g
        </Text>
        <Text style={{ fontSize: 10, color: "#9ca3af" }}>fiber/100g</Text>
      </View>
    </Pressable>
  );
}
