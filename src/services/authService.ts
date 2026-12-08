import type { AuthSession } from "@/types/xelarm";

/**
 * Phase 2 Auth Service Adapter.
 * Currently operates in local preview mode for Phase 1 UI validation.
 * Phase 2 will wire this to the Xela ID backend API.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  fullName: string;
  email: string;
  password: string;
  acceptedLegal: boolean;
}

export async function previewLogin(payload: LoginPayload): Promise<AuthSession> {
  // Phase 1 simulation stub - Phase 2 will perform authenticated API request
  return {
    user: {
      id: "xela_preview_pending",
      email: payload.email,
      displayName: payload.email.split("@")[0] || "Usuario Xela",
      createdAt: new Date().toISOString(),
    },
    token: null,
    isAuthenticated: false,
  };
}

export async function previewRegister(payload: RegisterPayload): Promise<{ pendingPhase2: boolean; email: string }> {
  if (!payload.acceptedLegal) {
    throw new Error("LEGAL_CONSENT_REQUIRED");
  }
  return {
    pendingPhase2: true,
    email: payload.email,
  };
}
