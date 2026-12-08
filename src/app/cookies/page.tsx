"use client";

import React from "react";
import { Settings2 } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";
import { useCookieConsent } from "@/components/legal/CookieBanner";

export default function CookiesPolicyPage() {
  const { t } = useI18n();
  const { openModal } = useCookieConsent();
  const cookiesDoc = t.legalPages.cookies;

  return (
    <LegalDocumentShell
      badge={cookiesDoc.badge}
      title={cookiesDoc.title}
      subtitle={cookiesDoc.subtitle}
      sections={cookiesDoc.sections}
      extraContent={
        <div className="space-y-6">
          {/* Cookie & localStorage Inventory Table */}
          <div className="xela-glass overflow-hidden rounded-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-violet-500/20 bg-[#07060E]/65 px-6 py-4">
              <span className="text-sm font-bold text-white">Xelarm Storage Inventory</span>
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-500/40 bg-fuchsia-500/15 px-3 py-1.5 text-xs font-semibold text-fuchsia-200 transition hover:bg-fuchsia-500/25"
              >
                <Settings2 className="h-3.5 w-3.5" />
                {t.footer.links.cookieSettings}
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-violet-500/20 bg-[#07060E]/50 text-[11px] font-semibold tracking-wider text-[#B4B0C8] uppercase">
                    <th className="px-5 py-3">{cookiesDoc.tableHeaders.name}</th>
                    <th className="px-5 py-3">{cookiesDoc.tableHeaders.storage}</th>
                    <th className="px-5 py-3">{cookiesDoc.tableHeaders.category}</th>
                    <th className="px-5 py-3">{cookiesDoc.tableHeaders.purpose}</th>
                    <th className="px-5 py-3">{cookiesDoc.tableHeaders.duration}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-500/15">
                  {cookiesDoc.inventory.map((row) => (
                    <tr key={row.name} className="hover:bg-violet-950/20">
                      <td className="tabular-clock px-5 py-3.5 font-semibold text-violet-200">
                        {row.name}
                      </td>
                      <td className="px-5 py-3.5 text-[#B4B0C8]">{row.storageType}</td>
                      <td className="px-5 py-3.5 text-fuchsia-300">{row.category}</td>
                      <td className="px-5 py-3.5 leading-relaxed text-[#B4B0C8]">{row.purpose}</td>
                      <td className="px-5 py-3.5 text-[#B4B0C8]">{row.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Browser Disable Instructions */}
          <section className="xela-glass rounded-2xl p-6 sm:p-7">
            <h2 className="text-lg font-bold text-white sm:text-xl">
              {cookiesDoc.browsersTitle}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {cookiesDoc.browsers.map((browser) => (
                <div
                  key={browser.name}
                  className="rounded-xl border border-violet-500/20 bg-[#07060E]/65 p-4"
                >
                  <h3 className="text-sm font-semibold text-white">{browser.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B4B0C8]">
                    {browser.instructions}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      }
    />
  );
}
