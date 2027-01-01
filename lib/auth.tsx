"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, ApiNotConfiguredError, type AuthUser, type Role, type SignupInput } from "@/lib/api";

type StoredUser = AuthUser & { password: string };

const USERS_KEY = "ihz_users";
const SESSION_KEY = "ihz_session";

const DEMO_USER: StoredUser = {
  name: "Demo Partner",
  email: "demo@indiahomez.com",
  phone: "+91 96000 82706",
  password: "demo1234",
  role: "agent",
  company: "IndiaHomez Realty",
};

function readUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed: StoredUser[] = raw ? JSON.parse(raw) : [];
    if (!parsed.some((u) => u.email === DEMO_USER.email)) {
      parsed.push(DEMO_USER);
      localStorage.setItem(USERS_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch {
    return [DEMO_USER];
  }
}

function writeUsers(users: StoredUser[]) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    /* storage unavailable */
  }
}

const strip = ({ password: _password, ...user }: StoredUser): AuthUser => user;

type AuthContextValue = {
  user: AuthUser | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  signup: (data: SignupInput) => Promise<AuthUser>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (email) {
        const found = readUsers().find((u) => u.email === email);
        if (found) setUser(strip(found));
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persistSession = useCallback((u: StoredUser) => {
    setUser(strip(u));
    try {
      localStorage.setItem(SESSION_KEY, u.email);
    } catch {
      /* ignore */
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<AuthUser> => {
      try {
        const remote = await api.login(email, password);
        setUser(remote);
        return remote;
      } catch (err) {
        if (!(err instanceof ApiNotConfiguredError)) throw err;
      }
      // Demo mode: on-device account store
      const found = readUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!found) throw new Error("No account found for this email. Please sign up first.");
      if (found.password !== password) throw new Error("Incorrect password. Please try again.");
      persistSession(found);
      return strip(found);
    },
    [persistSession]
  );

  const signup = useCallback(
    async (data: SignupInput): Promise<AuthUser> => {
      try {
        const remote = await api.signup(data);
        setUser(remote);
        return remote;
      } catch (err) {
        if (!(err instanceof ApiNotConfiguredError)) throw err;
      }
      const users = readUsers();
      if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        throw new Error("An account with this email already exists. Please log in.");
      }
      const created: StoredUser = { ...data, role: data.role as Role };
      writeUsers([...users, created]);
      persistSession(created);
      return strip(created);
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, ready, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}

export const ROLE_LABELS: Record<Role, string> = {
  buyer: "Buyer",
  seller: "Seller",
  agent: "Agent / Broker",
  builder: "Builder / Developer",
};
