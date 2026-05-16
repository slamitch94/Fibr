import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  TextInput,
  SectionList,
  Pressable,
  SafeAreaView,
  ScrollView,
} from "react-native";
import { calculateFiber, formatFiber } from "../../src/utils/fiber";
import { useFiberStore } from "../../src/stores/fiberStore";
import { HIGH_FIBER_FOODS } from "../../src/utils/constants";
import type { FoodItem } from "../../src/types";
import type { BuiltinFood } from "../../src/utils/constants";

function builtinToFoodItem(food: BuiltinFood): FoodItem {
  return {
    id: `builtin-${food.name}`,
    fdcId: 0,
    name: food.name,
    fiberPer100g: food.fiberPer100g,
    source: "Built-in database",
    cachedAt: new Date().toISOString(),
  };
}

const CATEGORIES = ["Seeds & Nuts", "Legumes", "Grains", "Fruits", "Vegetables", "Other"];

export default function SearchScreen() {
  const [query, setQuery] = useState("");
  const [selectedFood, setSelectedFood] = useState<FoodItem | null>(null);
  const [selectedBuiltin, setSelectedBuiltin] = useState<BuiltinFood | null>(null);
  const [grams, setGrams] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const addEntry = useFiberStore((s) => s.addEntry);

  const filteredFoods = useMemo(() => {
    const q = query.toLowerCase().trim();
    let foods = HIGH_FIBER_FOODS;

    if (q) {
      foods = foods.filter((f) => f.name.toLowerCase().includes(q));
    }

    if (activeCategory) {
      foods = foods.filter((f) => f.category === activeCategory);
    }

    const grouped: Record<string, BuiltinFood[]> = {};
    for (const food of foods) {
      if (!grouped[food.category]) grouped[food.category] = [];
      grouped[food.category].push(food);
    }

    return CATEGORIES.filter((cat) => grouped[cat] && grouped[cat].length > 0).map(
      (cat) => ({
        title: cat,
        data: grouped[cat].sort((a, b) => b.fiberPer100g - a.fiberPer100g),
      })
    );
  }, [query, activeCategory]);

  function handleSelectFood(food: BuiltinFood) {
    setSelectedBuiltin(food);
    setSelectedFood(builtinToFoodItem(food));
    setGrams(String(food.typicalServingG));
    setErrorMessage("");
    setToastMessage("");
  }

  function handleLog() {
    if (!selectedFood || !selectedBuiltin) return;
    const g = parseFloat(grams);
    if (isNaN(g) || g <= 0) {
      setErrorMessage("Please enter a positive number of grams.");
      return;
    }

    addEntry(selectedFood, g);
    const fiber = calculateFiber(selectedFood.fiberPer100g, g);
    setToastMessage(
      `${selectedFood.name} (${g}g) — ${formatFiber(fiber)} fiber added`
    );
    setSelectedFood(null);
    setSelectedBuiltin(null);
    setGrams("");
    setErrorMessage("");

    setTimeout(() => setToastMessage(""), 3000);
  }

  function handleCancel() {
    setSelectedFood(null);
    setSelectedBuiltin(null);
    setGrams("");
    setErrorMessage("");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      {/* Toast notification */}
      {toastMessage !== "" && (
        <View
          style={{
            position: "absolute",
            top: 60,
            left: 24,
            right: 24,
            backgroundColor: "#10b981",
            borderRadius: 12,
            padding: 16,
            zIndex: 100,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.15,
            shadowRadius: 8,
            elevation: 5,
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 14, textAlign: "center" }}>
            {toastMessage}
          </Text>
        </View>
      )}

      {/* Header + search */}
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: "800", color: "#1f2937", marginBottom: 12 }}>
          Search foods 🔍
        </Text>
        <TextInput
          placeholder="Filter foods..."
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            if (text.length > 0) setActiveCategory(null);
          }}
          style={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontSize: 16,
            backgroundColor: "#f9fafb",
          }}
        />
      </View>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 8, gap: 8 }}
        style={{ flexGrow: 0 }}
      >
        <Pressable
          onPress={() => setActiveCategory(null)}
          style={{
            paddingHorizontal: 14,
            paddingVertical: 8,
            borderRadius: 20,
            backgroundColor: activeCategory === null ? "#10b981" : "#f3f4f6",
          }}
        >
          <Text
            style={{
              fontSize: 13,
              fontWeight: "600",
              color: activeCategory === null ? "#fff" : "#6b7280",
            }}
          >
            All
          </Text>
        </Pressable>
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat}
            onPress={() => setActiveCategory(activeCategory === cat ? null : cat)}
            style={{
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 20,
              backgroundColor: activeCategory === cat ? "#10b981" : "#f3f4f6",
            }}
          >
            <Text
              style={{
                fontSize: 13,
                fontWeight: "600",
                color: activeCategory === cat ? "#fff" : "#6b7280",
              }}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Inline log panel */}
      {selectedFood && selectedBuiltin && (
        <View
          style={{
            marginHorizontal: 24,
            marginVertical: 8,
            backgroundColor: "#f0fdf4",
            borderRadius: 16,
            padding: 16,
            borderWidth: 2,
            borderColor: "#10b981",
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "700", color: "#065f46" }}>
                {selectedBuiltin.emoji} {selectedFood.name}
              </Text>
              <Text style={{ fontSize: 13, color: "#047857", marginTop: 2 }}>
                {selectedFood.fiberPer100g}g fiber per 100g
              </Text>
            </View>
            <Pressable onPress={handleCancel}>
              <Text style={{ fontSize: 20, color: "#9ca3af" }}>✕</Text>
            </Pressable>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center", marginTop: 12, gap: 8 }}>
            <TextInput
              placeholder="grams"
              value={grams}
              onChangeText={(text) => {
                setGrams(text);
                setErrorMessage("");
              }}
              keyboardType="numeric"
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: "#d1fae5",
                borderRadius: 10,
                paddingHorizontal: 14,
                paddingVertical: 10,
                fontSize: 18,
                backgroundColor: "#ffffff",
                textAlign: "center",
              }}
            />
            <Text style={{ fontSize: 15, color: "#6b7280" }}>g</Text>
          </View>

          {grams && !isNaN(parseFloat(grams)) && parseFloat(grams) > 0 && (
            <Text
              style={{
                fontSize: 15,
                color: "#10b981",
                fontWeight: "700",
                textAlign: "center",
                marginTop: 8,
              }}
            >
              = {formatFiber(calculateFiber(selectedFood.fiberPer100g, parseFloat(grams)))} fiber
            </Text>
          )}

          {errorMessage !== "" && (
            <Text style={{ fontSize: 13, color: "#ef4444", textAlign: "center", marginTop: 6 }}>
              {errorMessage}
            </Text>
          )}

          <Pressable
            onPress={handleLog}
            style={{
              backgroundColor: "#10b981",
              borderRadius: 10,
              paddingVertical: 14,
              alignItems: "center",
              marginTop: 12,
            }}
          >
            <Text style={{ color: "#fff", fontSize: 15, fontWeight: "700" }}>
              Add to today's log
            </Text>
          </Pressable>
        </View>
      )}

      {/* Food list */}
      <SectionList
        sections={filteredFoods}
        keyExtractor={(item) => item.name}
        renderSectionHeader={({ section: { title } }) => (
          <View style={{ backgroundColor: "#f9fafb", paddingHorizontal: 24, paddingVertical: 8 }}>
            <Text style={{ fontSize: 13, fontWeight: "700", color: "#6b7280", textTransform: "uppercase" }}>
              {title}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => handleSelectFood(item)}
            style={({ pressed }) => ({
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              paddingVertical: 12,
              paddingHorizontal: 24,
              backgroundColor: pressed ? "#f0fdf4" : selectedBuiltin?.name === item.name ? "#ecfdf5" : "#fff",
              borderBottomWidth: 1,
              borderBottomColor: "#f3f4f6",
            })}
          >
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1, gap: 10 }}>
              <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontSize: 15, fontWeight: "600", color: "#1f2937" }}>
                  {item.name}
                </Text>
                <Text style={{ fontSize: 12, color: "#9ca3af" }}>
                  ~{item.typicalServingG}g serving
                </Text>
              </View>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={{ fontSize: 15, fontWeight: "700", color: "#10b981" }}>
                {item.fiberPer100g}g
              </Text>
              <Text style={{ fontSize: 10, color: "#9ca3af" }}>per 100g</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={{ alignItems: "center", paddingTop: 40 }}>
            <Text style={{ fontSize: 40, marginBottom: 8 }}>🥬</Text>
            <Text style={{ color: "#9ca3af", textAlign: "center" }}>
              No matching foods found.
            </Text>
          </View>
        }
        stickySectionHeadersEnabled
      />
    </SafeAreaView>
  );
}
