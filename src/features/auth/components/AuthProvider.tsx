"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { getFirebaseAuth, hasFirebaseConfig } from "@/lib/firebase";
import {
  formatFirebaseAuthError,
  resolveRoleFromEmail,
} from "../logic/auth.logic";
import type {
  AuthContextValue,
  AuthUser,
  UserRole,
} from "../types/auth.types";

export const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) {
      queueMicrotask(() => {
        setAuthError(
          "Firebase is not configured. Add your Firebase keys to .env.local and restart the dev server."
        );
        setLoading(false);
      });
      return;
    }

    let settled = false;
    const safetyTimer = window.setTimeout(() => {
      if (!settled) {
        setLoading(false);
      }
    }, 5000);

    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        settled = true;
        window.clearTimeout(safetyTimer);
        try {
          if (!firebaseUser) {
            setUser(null);
            setRole(null);
            return;
          }

          const resolvedRole = resolveRoleFromEmail(firebaseUser.email);
          if (!resolvedRole) {
            await signOut(auth);
            setUser(null);
            setRole(null);
            setAuthError(
              `The account "${firebaseUser.email ?? "unknown"}" is not authorized for ParcelPilot. Please sign in with an admin or driver account.`
            );
            return;
          }

          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email ?? "",
          });
          setRole(resolvedRole);
          setAuthError(null);
        } catch (err) {
          setUser(null);
          setRole(null);
          setAuthError(formatFirebaseAuthError(err));
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        settled = true;
        window.clearTimeout(safetyTimer);
        setUser(null);
        setRole(null);
        setAuthError(formatFirebaseAuthError(err));
        setLoading(false);
      }
    );

    return () => {
      window.clearTimeout(safetyTimer);
      unsubscribe();
    };
  }, []);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    const auth = getFirebaseAuth();
    if (!auth || !hasFirebaseConfig()) {
      const message =
        "Firebase is not configured. Check your .env.local values.";
      setAuthError(message);
      throw new Error(message);
    }

    setAuthError(null);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      const friendlyMessage = formatFirebaseAuthError(error);
      setAuthError(friendlyMessage);
      throw new Error(friendlyMessage);
    }
  }, []);

  const logout = useCallback(async () => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    setAuthError(null);
    await signOut(auth);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role,
      loading,
      authError,
      clearAuthError,
      loginWithEmail,
      logout,
    }),
    [user, role, loading, authError, clearAuthError, loginWithEmail, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
