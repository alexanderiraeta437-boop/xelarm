"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Globe, Menu, X } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { XelarmLogoSVG } from "@/components/visuals/XelarmLogoSVG";
import { ApkDownloadModal } from "@/components/modals/ApkDownloadModal";

export function Navbar() {
  const { locale, setLocale, t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [apkModalOpen, setApkModalOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-violet-500/20 bg-[#07060E]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo: Xela + Xelarm */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 focus:outline-none"
            onClick={closeMobile}
          >
            <XelarmLogoSVG size={36} animate={true} />
            <div className="flex flex-col leading-none">
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#8B5CF6] uppercase">
                {t.brand.company}
              </span>
              <span className="text-lg font-bold tracking-tight text-white transition group-hover:text-fuchsia-200">
                {t.brand.product}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary Navigation">
            <Link
              href="/#inicio"
              className="text-sm font-medium text-[#B4B0C8] transition hover:text-white"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/#acerca-de-xela"
              className="text-sm font-medium text-[#B4B0C8] transition hover:text-white"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/#caracteristicas"
              className="text-sm font-medium text-[#B4B0C8] transition hover:text-white"
            >
              {t.nav.features}
            </Link>
            <button
              type="button"
              onClick={() => setApkModalOpen(true)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fuchsia-300 transition hover:text-white"
            >
              <Download className="h-3.5 w-3.5" />
              {t.nav.download}
            </button>
          </nav>

          {/* Desktop Controls: ES|EN + Auth */}
          <div className="hidden items-center gap-3 md:flex">
            {/* Instant Language Switcher */}
            <div
              className="inline-flex items-center rounded-xl border border-violet-500/25 bg-[#18142A]/75 p-0.5 text-xs"
              role="group"
              aria-label="Language selector"
            >
              <Globe className="mr-1 ml-1.5 h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setLocale("es")}
                className={`rounded-lg px-2 py-1 font-semibold transition ${
                  locale === "es"
                    ? "bg-violet-600 text-white shadow-[0_0_12px_rgba(124,58,237,0.6)]"
                    : "text-[#B4B0C8] hover:text-white"
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-lg px-2 py-1 font-semibold transition ${
                  locale === "en"
                    ? "bg-violet-600 text-white shadow-[0_0_12px_rgba(124,58,237,0.6)]"
                    : "text-[#B4B0C8] hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href="/login"
              className="rounded-xl border border-violet-500/30 bg-[#18142A]/50 px-3.5 py-2 text-sm font-medium text-white transition hover:border-violet-400/70 hover:bg-violet-950/60"
            >
              {t.nav.login}
            </Link>
            <Link
              href="/registro"
              className="xela-cta-magenta rounded-xl px-4 py-2 text-sm font-semibold text-white"
            >
              {t.nav.register}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setLocale(locale === "es" ? "en" : "es")}
              className="rounded-lg border border-violet-500/30 bg-[#18142A]/80 px-2.5 py-1.5 text-xs font-bold text-white"
            >
              {locale.toUpperCase()}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-500/30 bg-[#18142A]/80 text-white transition active:scale-95"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <div
          className={`overflow-hidden border-t border-violet-500/20 bg-[#07060E]/95 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
            mobileOpen ? "max-h-[420px] py-4 opacity-100" : "max-h-0 border-t-0 py-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 px-4">
            <Link
              href="/#inicio"
              onClick={closeMobile}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#B4B0C8] hover:bg-violet-950/50 hover:text-white"
            >
              {t.nav.home}
            </Link>
            <Link
              href="/#acerca-de-xela"
              onClick={closeMobile}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#B4B0C8] hover:bg-violet-950/50 hover:text-white"
            >
              {t.nav.about}
            </Link>
            <Link
              href="/#caracteristicas"
              onClick={closeMobile}
              className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#B4B0C8] hover:bg-violet-950/50 hover:text-white"
            >
              {t.nav.features}
            </Link>
            <button
              type="button"
              onClick={() => {
                closeMobile();
                setApkModalOpen(true);
              }}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-fuchsia-300 hover:bg-violet-950/50"
            >
              <Download className="h-4 w-4" />
              {t.nav.download}
            </button>
            <div className="mt-2 grid grid-cols-2 gap-2.5 border-t border-violet-500/20 pt-3">
              <Link
                href="/login"
                onClick={closeMobile}
                className="rounded-xl border border-violet-500/35 bg-[#18142A]/70 py-2.5 text-center text-sm font-medium text-white"
              >
                {t.nav.login}
              </Link>
              <Link
                href="/registro"
                onClick={closeMobile}
                className="xela-cta-magenta rounded-xl py-2.5 text-center text-sm font-semibold text-white"
              >
                {t.nav.register}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <ApkDownloadModal open={apkModalOpen} onClose={() => setApkModalOpen(false)} />
    </>
  );
}
