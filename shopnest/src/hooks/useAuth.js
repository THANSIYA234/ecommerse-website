import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

/** Reads the signed-in user and the auth actions from AuthProvider. */
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
