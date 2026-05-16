import { create } from "zustand";

interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  email: string | null;
  displayName: string | null;
  isLoading: boolean;
  signIn: (email: string, userId: string, displayName?: string) => void;
  signOut: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  userId: null,
  email: null,
  displayName: null,
  isLoading: true,
  signIn: (email, userId, displayName) =>
    set({
      isAuthenticated: true,
      email,
      userId,
      displayName: displayName || email.split("@")[0],
      isLoading: false,
    }),
  signOut: () =>
    set({
      isAuthenticated: false,
      email: null,
      userId: null,
      displayName: null,
      isLoading: false,
    }),
  setLoading: (loading) => set({ isLoading: loading }),
}));
