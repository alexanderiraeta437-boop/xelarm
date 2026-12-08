"use client";

import React from "react";
import {
  AlarmClock,
  BellRing,
  Check,
  Laptop,
  Lock,
  Minus,
  RefreshCw,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

const FEATURE_ICONS = [AlarmClock, BellRing, RefreshCw, Lock, Sparkles, Smartphone];

export function FeaturesSection() {
  const { t } = useI18n();

  return (
    <section id="caracteristicas" className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Features Heading */}
        <div className="animate-kinetic-reveal max-w-3xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#8B5CF6] uppercase">
            {t.features.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.features.title}
          </h2>
          <p className="mt-3 text-base text-[#B4B0C8] sm:text-lg">{t.features.subtitle}</p>
        </div>

        {/* 6 Translucent Feature Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.cards.map((card, index) => {
            const Icon = FEATURE_ICONS[index] ?? AlarmClock;
            return (
              <div
                key={card.id}
                className="xela-glass animate-kinetic-reveal group rounded-3xl p-6 transition hover:-translate-y-1 hover:border-fuchsia-500/40"
                style={{ animationDelay: `${0.05 * index}s` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-600/15 text-[#8B5CF6] transition group-hover:border-fuchsia-500/40 group-hover:text-[#EC4899]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-violet-500/25 bg-[#07060E]/65 px-2.5 py-0.5 text-[11px] font-semibold text-violet-200">
                    {card.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B0C8]">{card.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Comparison Table: Web Version vs Android APK */}
        <div className="mt-20">
          <div className="animate-kinetic-reveal max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#EC4899] uppercase">
              {t.features.comparison.eyebrow}
            </span>
            <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
              {t.features.comparison.title}
            </h3>
            <p className="mt-2 text-sm text-[#B4B0C8] sm:text-base">
              {t.features.comparison.subtitle}
            </p>
          </div>

          <div className="xela-glass animate-kinetic-reveal mt-8 overflow-hidden rounded-3xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-violet-500/25 bg-[#07060E]/70">
                    <th className="px-6 py-4 text-xs font-semibold tracking-wider text-[#B4B0C8] uppercase">
                      {t.features.comparison.colFeature}
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-violet-300 uppercase">
                      <span className="inline-flex items-center gap-1.5">
                        <Laptop className="h-4 w-4" />
                        {t.features.comparison.colWeb}
                      </span>
                    </th>
                    <th className="px-6 py-4 text-center text-xs font-semibold tracking-wider text-fuchsia-300 uppercase">
                      <span className="inline-flex items-center gap-1.5">
                        <Smartphone className="h-4 w-4" />
                        {t.features.comparison.colApk}
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-500/15">
                  {t.features.comparison.rows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition hover:bg-violet-950/25"
                    >
                      <td className="px-6 py-4">
                        <div className="text-sm font-semibold text-white">{row.feature}</div>
                        <div className="mt-0.5 text-xs text-[#B4B0C8]">{row.detail}</div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.web ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-violet-500/35 bg-violet-600/20 px-2.5 py-1 text-xs font-semibold text-violet-200">
                            <Check className="h-3.5 w-3.5 text-[#8B5CF6]" />
                            {t.features.comparison.badgeIncluded}
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center rounded-full border border-violet-500/15 bg-[#07060E]/50 p-1.5 text-[#B4B0C8]/50">
                            <Minus className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {row.apk ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-fuchsia-500/40 bg-fuchsia-500/15 px-2.5 py-1 text-xs font-semibold text-fuchsia-200">
                            <Check className="h-3.5 w-3.5 text-[#EC4899]" />
                            {!row.web
                              ? t.features.comparison.badgeApkOnly
                              : t.features.comparison.badgeIncluded}
                          </span>
                        ) : (
                          <span className="inline-flex items-center justify-center rounded-full border border-violet-500/15 bg-[#07060E]/50 p-1.5 text-[#B4B0C8]/50">
                            <Minus className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
