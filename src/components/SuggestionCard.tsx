import React from "react";
import { View, Text, Pressable } from "react-native";
import type { Suggestion } from "../types";

interface SuggestionCardProps {
  suggestion: Suggestion;
  onPress: (suggestion: Suggestion) => void;
  onDismiss: (id: string) => void;
}

export function SuggestionCard({ suggestion, onPress, onDismiss }: SuggestionCardProps) {
  return (
    <Pressable
      onPress={() => onPress(suggestion)}
      style={{
        backgroundColor: "#ecfdf5",
        borderRadius: 16,
        padding: 16,
        marginRight: 12,
        width: 180,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "700", color: "#065f46", marginBottom: 4 }}>
        {suggestion.title}
      </Text>
      <Text style={{ fontSize: 12, color: "#047857", marginBottom: 8 }}>
        {suggestion.fiberPer100g}g fiber / 100g
      </Text>
      <Text style={{ fontSize: 11, color: "#6b7280", marginBottom: 12 }}>
        {suggestion.reason}
      </Text>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Pressable
          onPress={() => onPress(suggestion)}
          style={{
            backgroundColor: "#10b981",
            paddingHorizontal: 12,
            paddingVertical: 6,
            borderRadius: 8,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 12, fontWeight: "600" }}>Log it</Text>
        </Pressable>
        <Pressable
          onPress={() => onDismiss(suggestion.id)}
          style={{
            paddingHorizontal: 12,
            paddingVertical: 6,
          }}
        >
          <Text style={{ color: "#9ca3af", fontSize: 12 }}>Skip</Text>
        </Pressable>
      </View>
    </Pressable>
  );
}
