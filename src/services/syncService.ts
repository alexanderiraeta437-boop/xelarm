import type { AlarmSchedule } from "@/types/xelarm";

/**
 * Phase 2 Cloud Sync Service Adapter.
 * Defines the contract for synchronizing sleep schedules and alarms between Web and Android APK.
 */
export interface SyncStatus {
  state: "local-demo" | "synced" | "syncing" | "offline";
  lastSyncedAt: string | null;
}

export function getInitialSyncStatus(): SyncStatus {
  return {
    state: "local-demo",
    lastSyncedAt: null,
  };
}

export function formatMinutesTo24h(totalMinutes: number): string {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function computeSleepDuration(bedtimeMinutes: number, wakeMinutes: number): {
  hours: number;
  minutes: number;
  totalMinutes: number;
} {
  const b = ((Math.round(bedtimeMinutes) % 1440) + 1440) % 1440;
  const w = ((Math.round(wakeMinutes) % 1440) + 1440) % 1440;
  const diff = w >= b ? w - b : 1440 - b + w;
  return {
    hours: Math.floor(diff / 60),
    minutes: diff % 60,
    totalMinutes: diff,
  };
}

export const DEFAULT_DEMO_ALARM: AlarmSchedule = {
  id: "demo-sleep-cycle",
  label: "Ciclo Nocturno",
  bedtimeMinutes: 23 * 60 + 15, // 23:15
  wakeMinutes: 6 * 60 + 45, // 06:45 (7 hr 30 min)
  enabled: true,
  daysOfWeek: [1, 2, 3, 4, 5],
};
