import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useAuthStore } from "../src/stores/authStore";
import { useFiberStore } from "../src/stores/fiberStore";

export default function RootLayout() {
  const { isAuthenticated } = useAuthStore();
  const refreshSuggestions = useFiberStore((s) => s.refreshSuggestions);

  useEffect(() => {
    if (isAuthenticated) {
      refreshSuggestions();
    }
  }, [isAuthenticated]);

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
