import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Role, User } from "../../types/medical";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  theme: "light" | "dark";
  setAuth: (user: User, token: string) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
  hasRole: (roles: Role[]) => boolean;
  toggleTheme: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      theme: window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light",
      setAuth: (user, token) => {
        localStorage.setItem("accessToken", token);
        set({ user, accessToken: token });
      },
      logout: () => {
        localStorage.removeItem("accessToken");
        set({ user: null, accessToken: null });
      },
      isAuthenticated: () => Boolean(get().accessToken),
      hasRole: (roles) => {
        const user = get().user;
        return user ? roles.includes(user.role) : false;
      },
      toggleTheme: () => {
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" }));
      },
    }),
    { name: "auth-storage" },
  ),
);
