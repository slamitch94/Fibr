import React from "react";
import { View, Text, FlatList, SafeAreaView, Pressable } from "react-native";
import { useFiberStore } from "../../src/stores/fiberStore";

export default function HistoryScreen() {
  const { entries, removeEntry } = useFiberStore();

  const groupedByDate = entries.reduce<Record<string, typeof entries>>((acc, entry) => {
    const date = entry.loggedAt.split("T")[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(entry);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedByDate).sort((a, b) => b.localeCompare(a));

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffff" }}>
      <View style={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 8 }}>
        <Text style={{ fontSize: 24, fontWeight: "800", color: "#1f2937" }}>
          History 📋
        </Text>
      </View>

      {entries.length === 0 ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={{ fontSize: 48, marginBottom: 8 }}>🌿</Text>
          <Text style={{ color: "#9ca3af", textAlign: "center" }}>
            No entries yet.{"\n"}Start logging to build your history!
          </Text>
        </View>
      ) : (
        <FlatList
          data={sortedDates}
          keyExtractor={(date) => date}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32 }}
          renderItem={({ item: date }) => {
            const dayEntries = groupedByDate[date];
            const dayTotal = dayEntries.reduce((sum, e) => sum + e.fiberG, 0);

            return (
              <View style={{ marginBottom: 20 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 8,
                  }}
                >
                  <Text style={{ fontSize: 14, fontWeight: "700", color: "#6b7280" }}>
                    {formatDate(date)}
                  </Text>
                  <Text style={{ fontSize: 14, fontWeight: "700", color: "#10b981" }}>
                    {dayTotal.toFixed(1)}g fiber
                  </Text>
                </View>
                {dayEntries.map((entry) => (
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
                    <Text style={{ fontSize: 14, fontWeight: "700", color: "#10b981", marginRight: 12 }}>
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
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

function formatDate(dateStr: string): string {
  const today = new Date();
  const date = new Date(dateStr + "T00:00:00");
  const diffMs = today.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: today.getFullYear() !== date.getFullYear() ? "numeric" : undefined,
  });
}
