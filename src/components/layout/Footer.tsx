"use client";

import React from "react";
import Link from "next/link";
import { Settings2, Shield } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { useCookieConsent } from "@/components/legal/CookieBanner";
import { XelarmLogoSVG } from "@/components/visuals/XelarmLogoSVG";

export function Footer() {
  const { t } = useI18n();
  const { openModal } = useCookieConsent();

  return (
    <footer className="border-t border-violet-500/20 bg-[#07060E]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand Column */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <XelarmLogoSVG size={34} animate={false} />
              <div>
                <div className="text-[10px] font-semibold tracking-[0.22em] text-[#8B5CF6] uppercase">
                  {t.brand.company}
                </div>
                <div className="text-base font-bold text-white">{t.brand.product}</div>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#B4B0C8]">{t.footer.tagline}</p>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-950/40 px-3 py-1 text-[11px] font-medium text-violet-300">
              <Shield className="h-3 w-3 text-[#D946EF]" />
              {t.footer.phaseBadge}
            </span>
          </div>

          {/* Ecosystem Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              {t.footer.productTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B4B0C8]">
              <li>
                <Link href="/#inicio" className="transition hover:text-white">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/#acerca-de-xela" className="transition hover:text-white">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/#caracteristicas" className="transition hover:text-white">
                  {t.nav.features}
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition hover:text-white">
                  {t.nav.login}
                </Link>
              </li>
              <li>
                <Link href="/registro" className="transition hover:text-fuchsia-300">
                  {t.nav.register}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              {t.footer.legalTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B4B0C8]">
              <li>
                <Link href="/terminos" className="transition hover:text-white">
                  {t.footer.links.terms}
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="transition hover:text-white">
                  {t.footer.links.privacy}
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="transition hover:text-white">
                  {t.footer.links.cookies}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex items-center gap-1.5 text-fuchsia-300 transition hover:text-white"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  {t.footer.links.cookieSettings}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-violet-500/15 pt-6 text-xs text-[#B4B0C8] sm:flex-row sm:items-center">
          <p>{t.footer.rights}</p>
          <p className="tabular-clock text-violet-300/80">Xela · Xelarm v1.0.0</p>
        </div>
      </div>
    </footer>
  );
}
