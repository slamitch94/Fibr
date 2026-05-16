import React from "react";
import { View, Text } from "react-native";
import { getStreakMessage } from "../utils/constants";

interface StreakBadgeProps {
  days: number;
}

export function StreakBadge({ days }: StreakBadgeProps) {
  const message = getStreakMessage(days);

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: days > 0 ? "#ecfdf5" : "#f9fafb",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        gap: 8,
      }}
    >
      <Text style={{ fontSize: 24 }}>{days > 0 ? "🔥" : "🌱"}</Text>
      <View>
        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1f2937" }}>
          {days} day{days !== 1 ? "s" : ""}
        </Text>
        <Text style={{ fontSize: 12, color: "#6b7280" }}>{message}</Text>
      </View>
    </View>
  );
}
