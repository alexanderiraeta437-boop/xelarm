"use client";

import React from "react";
import { BatteryCharging, CloudCog, Shield, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";

export function AboutXelaSection() {
  const { t } = useI18n();

  const pillars = [
    {
      key: "encryption",
      icon: ShieldCheck,
      accent: "from-[#7C3AED]/30 to-[#8B5CF6]/10 border-violet-500/30 text-[#8B5CF6]",
      data: t.about.pillars.encryption,
    },
    {
      key: "sync",
      icon: CloudCog,
      accent: "from-[#D946EF]/25 to-[#8B5CF6]/10 border-fuchsia-500/30 text-[#D946EF]",
      data: t.about.pillars.sync,
    },
    {
      key: "battery",
      icon: BatteryCharging,
      accent: "from-[#EC4899]/25 to-[#7C3AED]/10 border-pink-500/30 text-[#EC4899]",
      data: t.about.pillars.battery,
    },
  ];

  return (
    <section id="acerca-de-xela" className="relative py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="animate-kinetic-reveal max-w-3xl">
          <span className="text-xs font-semibold tracking-[0.2em] text-[#D946EF] uppercase">
            {t.about.eyebrow}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t.about.title}
          </h2>
          <p className="mt-3 text-lg text-[#B4B0C8]">{t.about.lead}</p>
        </div>

        {/* Story + Mission */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <article className="xela-glass animate-kinetic-reveal rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-violet-300">
              <Shield className="h-4 w-4 text-[#8B5CF6]" />
              {t.about.storyTitle}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B4B0C8] sm:text-base">
              {t.about.storyBody1}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B4B0C8] sm:text-base">
              {t.about.storyBody2}
            </p>
          </article>

          <article className="xela-glass animate-kinetic-reveal flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-flex rounded-full border border-fuchsia-500/35 bg-fuchsia-500/15 px-3 py-1 text-[11px] font-semibold text-fuchsia-200">
                {t.brand.sloganSecondary}
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">{t.about.missionTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#B4B0C8] sm:text-base">
                {t.about.missionBody}
              </p>
            </div>
            <div className="mt-6 border-t border-violet-500/20 pt-4 text-xs font-medium text-violet-300">
              {t.brand.company} · {t.brand.sloganPrimary}
            </div>
          </article>
        </div>

        {/* Architecture Pillars */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.key}
                className="xela-glass animate-kinetic-reveal rounded-3xl p-6 transition hover:-translate-y-1 hover:border-violet-400/50"
                style={{ animationDelay: `${0.06 * (index + 1)}s` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${pillar.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="tabular-clock rounded-full border border-violet-500/25 bg-[#07060E]/70 px-2.5 py-1 text-[11px] font-semibold text-violet-200">
                    {pillar.data.badge}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{pillar.data.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B4B0C8]">{pillar.data.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
