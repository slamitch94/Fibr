import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { useAuthStore } from "../../src/stores/authStore";
import { useFiberStore } from "../../src/stores/fiberStore";
import { supabase } from "../../src/lib/supabase";

export default function SettingsScreen() {
  const { email, displayName, signOut: authSignOut } = useAuthStore();
  const { goalFiberG, setGoal, streakDays, entries } = useFiberStore();
  const [goalInput, setGoalInput] = useState(String(goalFiberG));
  const [editingGoal, setEditingGoal] = useState(false);

  function handleSaveGoal() {
    const g = parseFloat(goalInput);
    if (isNaN(g) || g <= 0 || g > 200) {
      Alert.alert("Invalid goal", "Please enter a number between 1 and 200.");
      return;
    }
    setGoal(g);
    setEditingGoal(false);
  }

  async function handleSignOut() {
    try {
      await supabase.auth.signOut();
    } catch {}
    authSignOut();
    router.replace("/(auth)/sign-in");
  }

  const totalFiber = entries.reduce((sum, e) => sum + e.fiberG, 0);
  const totalEntries = entries.length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 }}>
          <Text style={{ fontSize: 24, fontWeight: "800", color: "#1f2937" }}>
            Settings ⚙️
          </Text>
        </View>

        {/* Profile */}
        <View style={{ paddingHorizontal: 24, marginBottom: 28 }}>
          <Text style={{ fontSize: 12, fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>
            Profile
          </Text>
          <View style={{ backgroundColor: "#f9fafb", borderRadius: 16, padding: 16 }}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: "#1f2937" }}>
              {displayName ?? "Fibr User"}
            </Text>
            <Text style={{ fontSize: 14, color: "#6b7280", marginTop: 2 }}>
              {email}
            </Text>
          </View>
        </View>

        {/* Daily goal */}
        <View style={{ paddingHorizontal: 24, marginBottom: 28 }}>
          <Text style={{ fontSize: 12, fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>
            Daily Fiber Goal
          </Text>
          <View style={{ backgroundColor: "#f9fafb", borderRadius: 16, padding: 16 }}>
            {editingGoal ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <TextInput
                  value={goalInput}
                  onChangeText={setGoalInput}
                  keyboardType="numeric"
                  autoFocus
                  style={{
                    flex: 1,
                    borderWidth: 1,
                    borderColor: "#e5e7eb",
                    borderRadius: 8,
                    paddingHorizontal: 12,
                    paddingVertical: 10,
                    fontSize: 18,
                    textAlign: "center",
                    backgroundColor: "#ffffff",
                  }}
                />
                <Text style={{ fontSize: 16, color: "#6b7280" }}>g</Text>
                <Pressable
                  onPress={handleSaveGoal}
                  style={{
                    backgroundColor: "#10b981",
                    borderRadius: 8,
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                  }}
                >
                  <Text style={{ color: "#fff", fontWeight: "700" }}>Save</Text>
                </Pressable>
              </View>
            ) : (
              <Pressable
                onPress={() => {
                  setGoalInput(String(goalFiberG));
                  setEditingGoal(true);
                }}
                style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}
              >
                <View>
                  <Text style={{ fontSize: 24, fontWeight: "800", color: "#10b981" }}>
                    {goalFiberG}g
                  </Text>
                  <Text style={{ fontSize: 12, color: "#9ca3af", marginTop: 2 }}>
                    Tap to change
                  </Text>
                </View>
                <Text style={{ fontSize: 24 }}>✏️</Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Stats */}
        <View style={{ paddingHorizontal: 24, marginBottom: 28 }}>
          <Text style={{ fontSize: 12, fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>
            Your Stats
          </Text>
          <View style={{ backgroundColor: "#f9fafb", borderRadius: 16, padding: 16 }}>
            <View style={{ flexDirection: "row", justifyContent: "space-around" }}>
              <StatItem label="Streak" value={`${streakDays}`} emoji="🔥" />
              <StatItem label="Entries" value={`${totalEntries}`} emoji="📝" />
              <StatItem label="Total fiber" value={`${totalFiber.toFixed(0)}g`} emoji="🌿" />
            </View>
          </View>
        </View>

        {/* About */}
        <View style={{ paddingHorizontal: 24, marginBottom: 28 }}>
          <Text style={{ fontSize: 12, fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", marginBottom: 8 }}>
            About
          </Text>
          <View style={{ backgroundColor: "#f9fafb", borderRadius: 16, padding: 16 }}>
            <Text style={{ fontSize: 14, color: "#6b7280" }}>
              Fibr v1.0.0
            </Text>
            <Text style={{ fontSize: 12, color: "#9ca3af", marginTop: 4 }}>
              Nutrition data from USDA FoodData Central
            </Text>
          </View>
        </View>

        {/* Sign out */}
        <View style={{ paddingHorizontal: 24 }}>
          <Pressable
            onPress={handleSignOut}
            style={{
              backgroundColor: "#fef2f2",
              borderRadius: 12,
              paddingVertical: 16,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#ef4444", fontSize: 16, fontWeight: "600" }}>
              Sign Out
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatItem({ label, value, emoji }: { label: string; value: string; emoji: string }) {
  return (
    <View style={{ alignItems: "center" }}>
      <Text style={{ fontSize: 24 }}>{emoji}</Text>
      <Text style={{ fontSize: 20, fontWeight: "800", color: "#1f2937", marginTop: 4 }}>
        {value}
      </Text>
      <Text style={{ fontSize: 12, color: "#9ca3af" }}>{label}</Text>
    </View>
  );
}
