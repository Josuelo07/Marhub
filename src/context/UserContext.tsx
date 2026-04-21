"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import { User, UserRole } from "@/types";

// ─── Types ────────────────────────────────────────────────────────────────────

interface UserContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string, role?: UserRole) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  switchRole: (role: UserRole) => void; // dev helper — lets you preview both UIs
}

// ─── Mock data helpers ────────────────────────────────────────────────────────

const STORAGE_KEY = "marhub_user";

function makeUser(name: string, email: string, role: UserRole): User {
  return {
    id: `user_${Date.now()}`,
    name,
    email,
    role,
  };
}

// ─── Context ──────────────────────────────────────────────────────────────────

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Persist across page reloads (sessionStorage so it clears on tab close)
  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch {
      // ignore
    } finally {
      setIsLoading(false);
    }
  }, []);

  const persist = (u: User | null) => {
    if (u) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else sessionStorage.removeItem(STORAGE_KEY);
    setUser(u);
  };

  const login = useCallback(
    async (email: string, _password: string, role: UserRole = "student") => {
      // Simulated async delay (replace with real API call later)
      await new Promise((r) => setTimeout(r, 600));
      const name = email.split("@")[0].replace(/[._]/g, " ");
      const capitalised = name.replace(/\b\w/g, (c) => c.toUpperCase());
      persist(makeUser(capitalised, email, role));
    },
    []
  );

  const register = useCallback(
    async (name: string, email: string, _password: string, role: UserRole) => {
      await new Promise((r) => setTimeout(r, 600));
      persist(makeUser(name, email, role));
    },
    []
  );

  const logout = useCallback(() => {
    persist(null);
  }, []);

  const switchRole = useCallback(
    (role: UserRole) => {
      if (!user) return;
      persist({ ...user, role });
    },
    [user]
  );

  return (
    <UserContext.Provider value={{ user, isLoading, login, register, logout, switchRole }}>
      {children}
    </UserContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside <UserProvider>");
  return ctx;
}
