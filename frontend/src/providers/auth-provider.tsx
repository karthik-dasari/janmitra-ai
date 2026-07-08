"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useAuthStore } from "@/store/auth.store";
import { authService, type LoginCredentials } from "@/services/auth/auth.service";
import { tokenService } from "@/services/auth/token.service";
import type { User } from "@/types/auth";

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<User>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

/**
 * Non-httpOnly companion cookie the API sets alongside the httpOnly refresh
 * token. Its presence is the only signal the client has that a session might
 * exist — without it we skip the restore round-trip entirely, so anonymous
 * visitors on public pages never hit /auth/me.
 */
const SESSION_HINT_COOKIE = "janmitra_session_hint";

function hasSessionHint(): boolean {
  return document.cookie.split("; ").some((entry) => entry.startsWith(`${SESSION_HINT_COOKIE}=`));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { user, status, setUser, setStatus, clear } = useAuthStore();

  useEffect(() => {
    // Attempt silent session restore via the httpOnly refresh cookie.
    if (status !== "idle") return;
    if (!hasSessionHint()) {
      clear();
      return;
    }
    setStatus("loading");
    authService
      .me()
      .then(setUser)
      .catch(() => clear());
  }, [status, setUser, setStatus, clear]);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const { user: loggedInUser } = await authService.login(credentials);
      setUser(loggedInUser);
      return loggedInUser;
    },
    [setUser],
  );

  const logout = useCallback(async () => {
    await authService.logout();
    tokenService.clear();
    clear();
  }, [clear]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: status === "authenticated",
      isLoading: status === "loading" || status === "idle",
      login,
      logout,
    }),
    [user, status, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within <AuthProvider>");
  }
  return context;
}
