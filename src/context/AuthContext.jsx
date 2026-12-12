import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { authenticateWithPhone } from "@/services/authService";

const AUTH_STORAGE_KEY = "youbloom_auth_user";
const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed.phone === "string" ? parsed : null;
  } catch {
    return null;
  }
}

function persistUser(user) {
  try {
    if (user) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors (e.g. private mode restrictions)
  }
}

/**
 * Provides authentication state, mock phone login, and localStorage persistence.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const login = useCallback((phone) => {
    const result = authenticateWithPhone(phone);
    if (result.success && result.user) {
      setUser(result.user);
      persistUser(result.user);
    }
    return result;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    persistUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to access authentication state and actions.
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
