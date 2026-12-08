/**
 * Platform detection helpers prepared for Phase 3 (Capacitor Android packaging).
 */

export type RuntimePlatform = "web" | "android-capacitor";

export function detectRuntimePlatform(): RuntimePlatform {
  if (typeof window !== "undefined") {
    const win = window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } };
    if (win.Capacitor?.isNativePlatform?.()) {
      return "android-capacitor";
    }
  }
  return "web";
}

export const XELARM_APK_METADATA = {
  version: "1.0.0",
  buildCode: "10024",
  minAndroid: "Android 8.0 (API 26)+",
  sizeMb: "18.4 MB",
  packageId: "com.xela.xelarm",
  sha256Preview: "8f4c2e19...d7a0b31f",
  releaseDate: "2026-12-08",
} as const;
