"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, BellRing, Download, Lock, ShieldCheck, Sparkles } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { CrescentMoonSVG } from "@/components/visuals/CrescentMoonSVG";
import { CircularSleepDial } from "@/components/visuals/CircularSleepDial";
import { ApkDownloadModal } from "@/components/modals/ApkDownloadModal";
import { DEFAULT_DEMO_ALARM, formatMinutesTo24h } from "@/services/syncService";

export function HeroSection() {
  const { t } = useI18n();
  const [bedtimeMinutes, setBedtimeMinutes] = useState(DEFAULT_DEMO_ALARM.bedtimeMinutes);
  const [wakeMinutes, setWakeMinutes] = useState(DEFAULT_DEMO_ALARM.wakeMinutes);
  const [alarmEnabled, setAlarmEnabled] = useState(true);
  const [apkModalOpen, setApkModalOpen] = useState(false);

  return (
    <section id="inicio" className="relative overflow-hidden pt-10 pb-20 sm:pt-14 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Hero Copy */}
          <div className="animate-kinetic-reveal lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-[#18142A]/80 px-3.5 py-1.5 text-xs font-semibold text-violet-200">
              <Sparkles className="h-3.5 w-3.5 text-[#D946EF]" />
              {t.hero.badge}
            </div>

            <h1 className="mt-5 text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl">
              {t.hero.title}
            </h1>

            <p className="mt-3 bg-gradient-to-r from-[#8B5CF6] via-[#D946EF] to-[#EC4899] bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
              {t.hero.subtitle}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B4B0C8]">
              {t.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => setApkModalOpen(true)}
                className="xela-cta-magenta inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white sm:text-base"
              >
                <Download className="h-4 w-4" />
                {t.hero.ctaDownload}
              </button>

              <Link
                href="/registro"
                className="inline-flex items-center gap-2 rounded-2xl border border-violet-500/35 bg-[#18142A]/70 px-5 py-3.5 text-sm font-semibold text-white transition hover:border-violet-400/70 hover:bg-violet-950/60 sm:text-base"
              >
                {t.hero.ctaCreateAccount}
                <ArrowRight className="h-4 w-4 text-[#D946EF]" />
              </Link>
            </div>

            {/* Trust pills */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/20 bg-[#18142A]/50 px-3 py-1.5 text-xs text-[#B4B0C8]">
                <Lock className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {t.hero.trustPill1}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/20 bg-[#18142A]/50 px-3 py-1.5 text-xs text-[#B4B0C8]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D946EF]" />
                {t.hero.trustPill2}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/20 bg-[#18142A]/50 px-3 py-1.5 text-xs text-[#B4B0C8]">
                <BellRing className="h-3.5 w-3.5 text-[#EC4899]" />
                {t.hero.trustPill3}
              </span>
            </div>
          </div>

          {/* Right Live Interactive Side-by-Side Mockups */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* Mockup 1: Night Mode + Crescent Moon SVG */}
            <div
              className="xela-glass animate-kinetic-reveal flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              style={{ animationDelay: "0.08s" }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#8B5CF6] uppercase">
                    {t.brand.product} · Night
                  </span>
                  <h2 className="mt-0.5 text-base font-bold text-white">
                    {t.hero.mockupNightTitle}
                  </h2>
                  <p className="text-xs text-[#B4B0C8]">{t.hero.mockupNightSubtitle}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                    alarmEnabled
                      ? "border-fuchsia-500/40 bg-fuchsia-500/15 text-fuchsia-200"
                      : "border-violet-500/20 bg-[#07060E]/60 text-[#B4B0C8]"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      alarmEnabled ? "bg-[#EC4899]" : "bg-[#B4B0C8]/50"
                    }`}
                  />
                  {alarmEnabled ? "ON" : "PAUSED"}
                </span>
              </div>

              {/* Custom Vector Moon & Stars */}
              <div className="my-2 flex items-center justify-center">
                <CrescentMoonSVG className="h-52 w-full max-w-[230px]" active={alarmEnabled} />
              </div>

              {/* Synced Next Alarm Box + Tactile Spring Toggle */}
              <div className="space-y-3">
                <div className="rounded-2xl border border-violet-500/25 bg-[#07060E]/75 p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#B4B0C8]">
                    <span>{t.hero.mockupNightNextAlarm}</span>
                    <span className="text-violet-300">{t.hero.mockupNightStatus}</span>
                  </div>
                  <div className="tabular-clock mt-1 flex items-baseline justify-between">
                    <span className="text-3xl font-bold tracking-tight text-white">
                      {formatMinutesTo24h(wakeMinutes)}
                    </span>
                    <span className="text-xs text-[#D946EF]">
                      {formatMinutesTo24h(bedtimeMinutes)} ☾
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-violet-500/20 bg-[#07060E]/60 px-3.5 py-2.5">
                  <span className="text-xs font-medium text-white">
                    {t.hero.mockupNightToggle}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={alarmEnabled}
                    aria-label={t.hero.mockupNightToggle}
                    onClick={() => setAlarmEnabled((prev) => !prev)}
                    className={`relative inline-flex h-7 w-12 items-center rounded-full border p-0.5 transition-colors ${
                      alarmEnabled
                        ? "border-fuchsia-400/60 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] shadow-[0_0_16px_rgba(236,72,153,0.45)]"
                        : "border-violet-500/30 bg-[#07060E]"
                    }`}
                  >
                    <span
                      className={`xela-switch-thumb inline-block h-5 w-5 rounded-full bg-white shadow ${
                        alarmEnabled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Mockup 2: Interactive Circular Sleep Dial */}
            <div
              className="xela-glass animate-kinetic-reveal flex flex-col justify-between rounded-3xl p-5 sm:p-6"
              style={{ animationDelay: "0.16s" }}
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#D946EF] uppercase">
                    Interactive SVG
                  </span>
                  <h2 className="mt-0.5 text-base font-bold text-white">
                    {t.hero.mockupDialTitle}
                  </h2>
                  <p className="text-xs text-[#B4B0C8]">{t.hero.mockupDialSubtitle}</p>
                </div>
              </div>

              <CircularSleepDial
                bedtimeMinutes={bedtimeMinutes}
                wakeMinutes={wakeMinutes}
                onChange={(nextBed, nextWake) => {
                  setBedtimeMinutes(nextBed);
                  setWakeMinutes(nextWake);
                }}
                labels={{
                  sleepGoal: t.hero.mockupDialSleepGoal,
                  hoursUnit: t.hero.mockupDialHoursUnit,
                  minutesUnit: t.hero.mockupDialMinutesUnit,
                  bedtime: t.hero.mockupDialBedtime,
                  wake: t.hero.mockupDialWake,
                }}
              />

              <p className="mt-2.5 text-center text-[11px] text-[#B4B0C8]">
                {t.hero.mockupDialHint}
              </p>
            </div>
          </div>
        </div>
      </div>

      <ApkDownloadModal open={apkModalOpen} onClose={() => setApkModalOpen(false)} />
    </section>
  );
}
