import React, { useEffect, useMemo } from "react";
import { View, Text, ScrollView, FlatList, SafeAreaView, Pressable } from "react-native";
import { router } from "expo-router";
import { useFiberStore } from "../../src/stores/fiberStore";
import { useAuthStore } from "../../src/stores/authStore";
import { ProgressRing } from "../../src/components/ProgressRing";
import { StreakBadge } from "../../src/components/StreakBadge";
import { SuggestionCard } from "../../src/components/SuggestionCard";
import { fiberProgress } from "../../src/utils/fiber";

function getLocalDateString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export default function HomeScreen() {
  const { displayName } = useAuthStore();
  const entries = useFiberStore((s) => s.entries);
  const goalFiberG = useFiberStore((s) => s.goalFiberG);
  const streakDays = useFiberStore((s) => s.streakDays);
  const suggestions = useFiberStore((s) => s.suggestions);
  const refreshSuggestions = useFiberStore((s) => s.refreshSuggestions);
  const removeEntry = useFiberStore((s) => s.removeEntry);

  const todayStr = getLocalDateString();

  const todayEntries = useMemo(
    () => entries.filter((e) => e.loggedAt.startsWith(todayStr)),
    [entries, todayStr]
  );

  const todayFiber = useMemo(
    () => todayEntries.reduce((sum, e) => sum + e.fiberG, 0),
    [todayEntries]
  );

  const progress = fiberProgress(todayFiber, goalFiberG);

  useEffect(() => {
    refreshSuggestions();
  }, []);

  const greeting = getGreeting();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ paddingHorizontal: 24, paddingTop: 16 }}>
          <Text style={{ fontSize: 14, color: "#9ca3af" }}>{greeting}</Text>
          <Text style={{ fontSize: 24, fontWeight: "800", color: "#1f2937", marginBottom: 24 }}>
            {displayName ?? "Friend"} 🌱
          </Text>
        </View>

        <View style={{ alignItems: "center", marginBottom: 24 }}>
          <ProgressRing
            progress={progress}
            consumed={todayFiber}
            goal={goalFiberG}
          />
        </View>

        <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
          <StreakBadge days={streakDays} />
        </View>

        {todayEntries.length > 0 && (
          <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: "#1f2937", marginBottom: 12 }}>
              Today's log
            </Text>
            {todayEntries.map((entry) => (
              <View
                key={entry.id}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingVertical: 10,
                  borderBottomWidth: 1,
                  borderBottomColor: "#f3f4f6",
                }}
              >
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, fontWeight: "600", color: "#1f2937" }}>
                    {entry.foodName}
                  </Text>
                  <Text style={{ fontSize: 12, color: "#9ca3af" }}>
                    {entry.grams}g
                  </Text>
                </View>
                <Text style={{ fontSize: 15, fontWeight: "700", color: "#10b981", marginRight: 12 }}>
                  +{entry.fiberG.toFixed(1)}g
                </Text>
                <Pressable
                  onPress={() => removeEntry(entry.id)}
                  hitSlop={8}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: "#fef2f2",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text style={{ color: "#ef4444", fontSize: 14, fontWeight: "700" }}>✕</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        {suggestions.length > 0 && (
          <View style={{ marginBottom: 24 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "700",
                color: "#1f2937",
                marginBottom: 12,
                paddingHorizontal: 24,
              }}
            >
              Next sprouts to try 🌿
            </Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 24 }}
              data={suggestions}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <SuggestionCard
                  suggestion={item}
                  onPress={() => router.push("/(tabs)/search")}
                  onDismiss={() => refreshSuggestions()}
                />
              )}
            />
          </View>
        )}

        {todayEntries.length === 0 && (
          <View style={{ alignItems: "center", paddingTop: 16 }}>
            <Text style={{ fontSize: 48, marginBottom: 8 }}>🥦</Text>
            <Text style={{ fontSize: 16, color: "#9ca3af", textAlign: "center" }}>
              No entries yet today.{"\n"}Search a food to get started!
            </Text>
            <Pressable
              onPress={() => router.push("/(tabs)/search")}
              style={{
                backgroundColor: "#10b981",
                borderRadius: 12,
                paddingHorizontal: 24,
                paddingVertical: 14,
                marginTop: 16,
              }}
            >
              <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
                Browse foods
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
