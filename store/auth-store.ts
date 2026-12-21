import { User } from "@/features/user/user.types";
import { create } from "zustand";

interface AuthStore {
  user: User | null;
  csrfToken: string | null;
  isAdmin: boolean;

  setUser: (user: User | null) => void;
  setCsrfToken: (token: string | null) => void;
  clearAuth: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  csrfToken: null,
  isAdmin: false,

  setUser: (user) =>
    set({
      user,
      isAdmin: user?.role === "MANAGER",
    }),

  setCsrfToken: (csrfToken) => set({ csrfToken }),

  clearAuth: () =>
    set({
      user: null,
      csrfToken: null,
      isAdmin: false,
    }),
}));