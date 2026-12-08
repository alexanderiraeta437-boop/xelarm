"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, Settings2, ShieldCheck, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { CookiePreferences } from "@/types/xelarm";

const CONSENT_STORAGE_KEY = "xelarm_cookie_consent";
const LOCALE_STORAGE_KEY = "xelarm_locale";

interface CookieContextValue {
  preferences: CookiePreferences | null;
  openModal: () => void;
}

const CookieContext = createContext<CookieContextValue | null>(null);

export function useCookieConsent(): CookieContextValue {
  const ctx = useContext(CookieContext);
  if (!ctx) {
    throw new Error("useCookieConsent must be used within CookieConsentProvider");
  }
  return ctx;
}

function TactileSwitch({
  checked,
  disabled = false,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  disabled?: boolean;
  onChange?: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border p-0.5 transition-colors ${
        disabled ? "cursor-not-allowed opacity-75" : "cursor-pointer"
      } ${
        checked
          ? "border-fuchsia-400/60 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] shadow-[0_0_16px_rgba(217,70,239,0.4)]"
          : "border-violet-500/30 bg-[#07060E]/80"
      }`}
    >
      <span
        className={`xela-switch-thumb inline-block h-5 w-5 rounded-full bg-white shadow-md ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function CookieConsentProvider({ children }: { children: React.ReactNode }) {
  const { t, locale } = useI18n();
  const [hydrated, setHydrated] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [draftLanguage, setDraftLanguage] = useState(true);
  const [draftAnalytics, setDraftAnalytics] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CookiePreferences;
        setPreferences(parsed);
        setDraftLanguage(Boolean(parsed.language));
        setDraftAnalytics(Boolean(parsed.analytics));
        setShowBanner(false);
      } else {
        setShowBanner(true);
      }
    } catch {
      setShowBanner(true);
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistChoice = (language: boolean, analytics: boolean) => {
    const next: CookiePreferences = {
      technical: true,
      language,
      analytics,
      consentTimestamp: new Date().toISOString(),
    };
    setPreferences(next);
    setDraftLanguage(language);
    setDraftAnalytics(analytics);
    setShowBanner(false);
    setShowModal(false);

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      if (!language) {
        window.localStorage.removeItem(LOCALE_STORAGE_KEY);
      } else {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      }
    } catch {
      // Ignore storage errors
    }
  };

  const openModal = () => {
    if (preferences) {
      setDraftLanguage(preferences.language);
      setDraftAnalytics(preferences.analytics);
    }
    setShowModal(true);
  };

  return (
    <CookieContext.Provider value={{ preferences, openModal }}>
      {children}

      {/* Persistent First-Visit Bottom Banner */}
      {hydrated && showBanner && !showModal && (
        <aside
          role="dialog"
          aria-live="polite"
          aria-label={t.cookiesBanner.title}
          className="fixed inset-x-0 bottom-0 z-50 p-3 sm:p-5"
        >
          <div className="xela-glass animate-kinetic-reveal mx-auto flex max-w-6xl flex-col gap-4 rounded-2xl p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/35 bg-violet-600/20 text-[#D946EF]">
                <Cookie className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-white sm:text-base">
                  {t.cookiesBanner.title}
                </h2>
                <p className="max-w-2xl text-xs leading-relaxed text-[#B4B0C8] sm:text-sm">
                  {t.cookiesBanner.description}{" "}
                  <Link
                    href="/cookies"
                    className="font-medium text-[#D946EF] underline decoration-fuchsia-500/40 underline-offset-4 transition hover:text-white"
                  >
                    {t.cookiesBanner.policyLink}
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/35 bg-[#07060E]/70 px-3.5 py-2 text-xs font-medium text-[#B4B0C8] transition hover:border-violet-400/60 hover:text-white sm:text-sm"
              >
                <Settings2 className="h-4 w-4 text-[#8B5CF6]" />
                {t.cookiesBanner.customize}
              </button>
              <button
                type="button"
                onClick={() => persistChoice(false, false)}
                className="rounded-xl border border-violet-500/30 bg-violet-950/40 px-3.5 py-2 text-xs font-medium text-white transition hover:border-violet-400/60 hover:bg-violet-900/40 sm:text-sm"
              >
                {t.cookiesBanner.onlyEssential}
              </button>
              <button
                type="button"
                onClick={() => persistChoice(true, true)}
                className="xela-cta-magenta rounded-xl px-4 py-2 text-xs font-semibold text-white sm:text-sm"
              >
                {t.cookiesBanner.acceptAll}
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Cookie Customization Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="xela-cookie-modal-title"
        >
          <div className="xela-glass animate-kinetic-reveal relative w-full max-w-lg rounded-2xl p-6 sm:p-7">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              aria-label={t.apkModal.closeBtn}
              className="absolute top-4 right-4 rounded-lg border border-violet-500/25 p-1.5 text-[#B4B0C8] transition hover:border-violet-400/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5 text-[#D946EF]">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-xs font-semibold tracking-wider uppercase">
                Xela Privacy Control
              </span>
            </div>

            <h2
              id="xela-cookie-modal-title"
              className="mt-2 text-xl font-bold text-white"
            >
              {t.cookiesBanner.modalTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#B4B0C8]">
              {t.cookiesBanner.modalSubtitle}
            </p>

            <div className="mt-5 space-y-3.5">
              {/* Technical / Session (Always Active) */}
              <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/65 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      {t.cookiesBanner.categories.technical.title}
                    </h3>
                    <span className="mt-0.5 inline-block rounded-full bg-violet-500/20 px-2 py-0.5 text-[11px] font-medium text-violet-300">
                      {t.cookiesBanner.alwaysActive}
                    </span>
                  </div>
                  <TactileSwitch
                    checked={true}
                    disabled={true}
                    ariaLabel={t.cookiesBanner.categories.technical.title}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B4B0C8]">
                  {t.cookiesBanner.categories.technical.desc}
                </p>
              </div>

              {/* Language Preferences */}
              <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/65 p-4">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-sm font-semibold text-white">
                    {t.cookiesBanner.categories.language.title}
                  </h3>
                  <TactileSwitch
                    checked={draftLanguage}
                    onChange={setDraftLanguage}
                    ariaLabel={t.cookiesBanner.categories.language.title}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B4B0C8]">
                  {t.cookiesBanner.categories.language.desc}
                </p>
              </div>

              {/* Technical Analytics */}
              <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/65 p-4">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-sm font-semibold text-white">
                    {t.cookiesBanner.categories.analytics.title}
                  </h3>
                  <TactileSwitch
                    checked={draftAnalytics}
                    onChange={setDraftAnalytics}
                    ariaLabel={t.cookiesBanner.categories.analytics.title}
                  />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#B4B0C8]">
                  {t.cookiesBanner.categories.analytics.desc}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/cookies"
                onClick={() => setShowModal(false)}
                className="text-xs font-medium text-[#D946EF] underline underline-offset-4 hover:text-white"
              >
                {t.cookiesBanner.policyLink}
              </Link>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => persistChoice(false, false)}
                  className="rounded-xl border border-violet-500/30 px-3.5 py-2 text-xs font-medium text-[#B4B0C8] transition hover:text-white"
                >
                  {t.cookiesBanner.onlyEssential}
                </button>
                <button
                  type="button"
                  onClick={() => persistChoice(draftLanguage, draftAnalytics)}
                  className="xela-cta-magenta rounded-xl px-4 py-2 text-xs font-semibold text-white"
                >
                  {t.cookiesBanner.savePrefs}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </CookieContext.Provider>
  );
}
