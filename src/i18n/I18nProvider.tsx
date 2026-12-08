"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { es } from "./es";
import { en } from "./en";
import type { Locale, TranslationDictionary } from "./types";

interface I18nContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  t: TranslationDictionary;
}

const LOCALE_STORAGE_KEY = "xelarm_locale";
const CONSENT_STORAGE_KEY = "xelarm_cookie_consent";

const I18nContext = createContext<I18nContextValue | null>(null);

function canPersistLanguagePreference(): boolean {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return true; // Before explicit rejection, allow user's active choice
    const parsed = JSON.parse(raw) as { language?: boolean };
    return parsed.language !== false;
  } catch {
    return true;
  }
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if ((saved === "es" || saved === "en") && canPersistLanguagePreference()) {
        setLocaleState(saved);
        document.documentElement.lang = saved;
      } else {
        document.documentElement.lang = "es";
      }
    } catch {
      document.documentElement.lang = "es";
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      if (canPersistLanguagePreference()) {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "es" ? "en" : "es");
  }, [locale, setLocale]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: locale === "en" ? en : es,
    }),
    [locale, setLocale, toggleLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
