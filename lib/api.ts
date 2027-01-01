/**
 * IndiaHomez API layer (B2B-ready).
 *
 * The site currently runs as a static export, so auth runs in DEMO mode
 * (browser localStorage). To go live with real accounts:
 *
 *   1. Deploy a backend (e.g. Next.js API routes / serverless + Neon Postgres)
 *      exposing:  POST /auth/signup · POST /auth/login · GET /auth/me
 *                 GET/POST /listings · GET /enquiries · ...
 *   2. Set NEXT_PUBLIC_API_BASE_URL to that backend's URL.
 *
 * When the env var is set, every call below hits the real backend;
 * when it is unset, calls throw ApiNotConfiguredError and the UI
 * transparently falls back to the on-device demo store.
 */

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export type Role = "buyer" | "seller" | "agent" | "builder";

export type AuthUser = {
  name: string;
  email: string;
  phone?: string;
  role: Role;
  company?: string;
};

export type SignupInput = {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
  company?: string;
};

export class ApiNotConfiguredError extends Error {
  constructor() {
    super("Backend not configured (NEXT_PUBLIC_API_BASE_URL is unset) — demo mode active.");
    this.name = "ApiNotConfiguredError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_BASE_URL) throw new ApiNotConfiguredError();
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {
      /* keep default message */
    }
    throw new Error(message);
  }
  return res.json() as Promise<T>;
}

export const api = {
  login: (email: string, password: string) =>
    request<AuthUser>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  signup: (data: SignupInput) =>
    request<AuthUser>("/auth/signup", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  me: (token: string) =>
    request<AuthUser>("/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }),
};
