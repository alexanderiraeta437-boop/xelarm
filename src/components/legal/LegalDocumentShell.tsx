"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, FileText } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import type { LegalSection } from "@/i18n/types";

interface LegalDocumentShellProps {
  badge: string;
  title: string;
  subtitle: string;
  sections: LegalSection[];
  extraContent?: React.ReactNode;
}

export function LegalDocumentShell({
  badge,
  title,
  subtitle,
  sections,
  extraContent,
}: LegalDocumentShellProps) {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#B4B0C8] transition hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.legalPages.backToHome}
      </Link>

      {/* Header Banner */}
      <div className="xela-glass animate-kinetic-reveal rounded-3xl p-6 sm:p-9">
        <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-600/20 px-3 py-1 text-xs font-semibold text-violet-200">
          <FileText className="h-3.5 w-3.5 text-[#D946EF]" />
          {badge}
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#B4B0C8] sm:text-base">
          {subtitle}
        </p>
        <div className="mt-4 text-xs text-violet-300/90">
          {t.legalPages.lastUpdatedLabel}{" "}
          <span className="font-semibold text-white">{t.legalPages.lastUpdatedDate}</span>
        </div>
      </div>

      {/* Main Content + Sticky Index */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-4">
          <div className="xela-glass sticky top-24 rounded-2xl p-5">
            <h2 className="text-xs font-semibold tracking-wider text-[#D946EF] uppercase">
              {t.legalPages.tableOfContents}
            </h2>
            <nav className="mt-3 space-y-1.5" aria-label={t.legalPages.tableOfContents}>
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#B4B0C8] transition hover:bg-violet-950/50 hover:text-white"
                >
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="mt-5 space-y-2 border-t border-violet-500/20 pt-4 text-xs">
              <Link href="/terminos" className="block text-violet-300 hover:text-white">
                → {t.footer.links.terms}
              </Link>
              <Link href="/privacidad" className="block text-violet-300 hover:text-white">
                → {t.footer.links.privacy}
              </Link>
              <Link href="/cookies" className="block text-violet-300 hover:text-white">
                → {t.footer.links.cookies}
              </Link>
            </div>
          </div>
        </aside>

        <div className="space-y-6 lg:col-span-8">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="xela-glass scroll-mt-24 rounded-2xl p-6 sm:p-7"
            >
              <h2 className="text-lg font-bold text-white sm:text-xl">{section.title}</h2>

              {section.highlight && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-fuchsia-500/45 bg-fuchsia-500/15 p-4 text-xs leading-relaxed text-fuchsia-100 sm:text-sm">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#EC4899]" />
                  <p className="font-medium">{section.highlight}</p>
                </div>
              )}

              <div className="mt-3 space-y-3">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-sm leading-relaxed text-[#B4B0C8]">
                    {p}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-4 space-y-2 border-l-2 border-violet-500/40 pl-4">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx} className="text-sm leading-relaxed text-[#B4B0C8]">
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {extraContent}
        </div>
      </div>
    </div>
  );
}
