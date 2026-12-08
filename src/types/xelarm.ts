/**
 * Core domain types for Xelarm (Xela ecosystem).
 * Prepared for Phase 1 (UI), Phase 2 (Cloud Sync & Xela ID Auth), and Phase 3 (Capacitor Android).
 */

export type Locale = "es" | "en";

export interface CookiePreferences {
  technical: true; // Always required for session & preferences
  language: boolean;
  analytics: boolean;
  consentTimestamp: string;
}

export interface AlarmSchedule {
  id: string;
  label: string;
  bedtimeMinutes: number; // Minutes from midnight (0 - 1439)
  wakeMinutes: number; // Minutes from midnight (0 - 1439)
  enabled: boolean;
  daysOfWeek: number[]; // 0 = Sun ... 6 = Sat
  syncedAt?: string;
}

export interface XelaUser {
  id: string;
  email: string;
  displayName: string;
  createdAt: string;
}

export interface AuthSession {
  user: XelaUser | null;
  token: string | null;
  isAuthenticated: boolean;
}
