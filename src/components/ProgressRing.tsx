import React from "react";
import { View, Text } from "react-native";
import Svg, { Circle } from "react-native-svg";

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  consumed: number;
  goal: number;
}

export function ProgressRing({
  progress,
  size = 200,
  strokeWidth = 14,
  consumed,
  goal,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - Math.min(progress, 1));
  const isComplete = progress >= 1;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size} style={{ position: "absolute" }}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={isComplete ? "#10b981" : "#34d399"}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={{ alignItems: "center" }}>
        <Text style={{ fontSize: 36, fontWeight: "800", color: isComplete ? "#10b981" : "#1f2937" }}>
          {consumed.toFixed(1)}g
        </Text>
        <Text style={{ fontSize: 14, color: "#6b7280", marginTop: 2 }}>
          of {goal}g goal
        </Text>
        {isComplete && (
          <Text style={{ fontSize: 14, color: "#10b981", fontWeight: "600", marginTop: 4 }}>
            Goal reached!
          </Text>
        )}
      </View>
    </View>
  );
}
