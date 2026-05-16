import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Link, router } from "expo-router";
import { useAuthStore } from "../../src/stores/authStore";
import { supabase } from "../../src/lib/supabase";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const signIn = useAuthStore((s) => s.signIn);

  async function handleSignIn() {
    if (!email || !password) {
      Alert.alert("Missing fields", "Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        signIn(data.user.email ?? email, data.user.id);
        router.replace("/(tabs)");
      }
    } catch (err: any) {
      Alert.alert("Sign in failed", err.message ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleDemoSignIn() {
    signIn("demo@fibr.app", "demo-user-id", "Demo User");
    router.replace("/(tabs)");
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: "#ffffff" }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          paddingHorizontal: 32,
        }}
      >
        <Text
          style={{
            fontSize: 40,
            fontWeight: "800",
            color: "#10b981",
            textAlign: "center",
            marginBottom: 4,
          }}
        >
          Fibr
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: "#6b7280",
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          Track your fiber. Grow your streak. 🌱
        </Text>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          style={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
            marginBottom: 12,
            backgroundColor: "#f9fafb",
          }}
        />

        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={{
            borderWidth: 1,
            borderColor: "#e5e7eb",
            borderRadius: 12,
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
            marginBottom: 24,
            backgroundColor: "#f9fafb",
          }}
        />

        <Pressable
          onPress={handleSignIn}
          disabled={loading}
          style={{
            backgroundColor: "#10b981",
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: "center",
            marginBottom: 12,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "700" }}>
              Sign In
            </Text>
          )}
        </Pressable>

        <Pressable
          onPress={handleDemoSignIn}
          style={{
            backgroundColor: "#f3f4f6",
            borderRadius: 12,
            paddingVertical: 16,
            alignItems: "center",
            marginBottom: 24,
          }}
        >
          <Text style={{ color: "#6b7280", fontSize: 16, fontWeight: "600" }}>
            Try Demo Mode
          </Text>
        </Pressable>

        <Link href="/(auth)/sign-up" asChild>
          <Pressable style={{ alignItems: "center" }}>
            <Text style={{ color: "#6b7280", fontSize: 14 }}>
              Don't have an account?{" "}
              <Text style={{ color: "#10b981", fontWeight: "600" }}>Sign up</Text>
            </Text>
          </Pressable>
        </Link>
      </View>
    </KeyboardAvoidingView>
  );
}
