import React, { createContext, useContext } from "react";

const AuthContext = createContext(null);

/**
 * Phase 1 placeholder AuthProvider; full state & localStorage persistence in Phase 2.
 */
export function AuthProvider({ children }) {
  const value = {
    isAuthenticated: false,
    userPhone: null,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
