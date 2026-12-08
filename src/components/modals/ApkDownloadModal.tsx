"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Cpu,
  Download,
  HardDrive,
  Info,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { XELARM_APK_METADATA } from "@/lib/platform";

interface ApkDownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function ApkDownloadModal({ open, onClose }: ApkDownloadModalProps) {
  const { t } = useI18n();
  const [manifestTriggered, setManifestTriggered] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apk-modal-title"
      onClick={onClose}
    >
      <div
        className="xela-glass animate-kinetic-reveal relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.apkModal.closeBtn}
          className="absolute top-5 right-5 rounded-xl border border-violet-500/25 bg-[#07060E]/60 p-2 text-[#B4B0C8] transition hover:border-violet-400/60 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header */}
        <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/35 bg-fuchsia-500/15 px-3 py-1 text-xs font-semibold text-fuchsia-300">
          <Smartphone className="h-3.5 w-3.5" />
          {t.apkModal.badge}
        </div>
        <h2 id="apk-modal-title" className="mt-3 text-2xl font-bold text-white sm:text-3xl">
          {t.apkModal.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#B4B0C8]">{t.apkModal.subtitle}</p>

        {/* Technical Metadata Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/70 p-3">
            <div className="text-[11px] text-[#B4B0C8]">{t.apkModal.versionLabel}</div>
            <div className="tabular-clock mt-1 text-sm font-bold text-white">
              v{XELARM_APK_METADATA.version}
            </div>
          </div>
          <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/70 p-3">
            <div className="flex items-center gap-1 text-[11px] text-[#B4B0C8]">
              <HardDrive className="h-3 w-3 text-[#8B5CF6]" />
              {t.apkModal.sizeLabel}
            </div>
            <div className="tabular-clock mt-1 text-sm font-bold text-white">
              {XELARM_APK_METADATA.sizeMb}
            </div>
          </div>
          <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/70 p-3">
            <div className="flex items-center gap-1 text-[11px] text-[#B4B0C8]">
              <Cpu className="h-3 w-3 text-[#D946EF]" />
              {t.apkModal.minAndroidLabel}
            </div>
            <div className="mt-1 text-xs font-semibold text-white">
              {XELARM_APK_METADATA.minAndroid}
            </div>
          </div>
          <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/70 p-3">
            <div className="flex items-center gap-1 text-[11px] text-[#B4B0C8]">
              <ShieldCheck className="h-3 w-3 text-[#EC4899]" />
              {t.apkModal.packageLabel}
            </div>
            <div className="tabular-clock mt-1 truncate text-xs font-semibold text-violet-200">
              {XELARM_APK_METADATA.packageId}
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-violet-500/20 bg-[#07060E]/55 px-3.5 py-2 text-xs">
          <span className="text-[#B4B0C8]">{t.apkModal.shaLabel}</span>
          <span className="tabular-clock text-violet-300">{XELARM_APK_METADATA.sha256Preview}</span>
        </div>

        {/* Step-by-step installation guide */}
        <h3 className="mt-6 text-sm font-semibold tracking-wide text-white uppercase">
          {t.apkModal.stepsTitle}
        </h3>
        <div className="mt-3 space-y-2.5">
          {t.apkModal.steps.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-violet-500/20 bg-[#07060E]/60 p-3.5"
            >
              <div className="text-sm font-semibold text-white">{step.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#B4B0C8]">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Phase 1 Notice */}
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-violet-500/35 bg-violet-950/35 p-3.5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
          <div>
            <div className="text-xs font-semibold text-violet-200">{t.apkModal.noticeTitle}</div>
            <p className="mt-0.5 text-xs leading-relaxed text-[#B4B0C8]">
              {t.apkModal.noticeBody}
            </p>
          </div>
        </div>

        {manifestTriggered && (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-fuchsia-500/40 bg-fuchsia-500/15 p-3 text-xs text-fuchsia-200">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#EC4899]" />
            <span>{t.apkModal.downloadingMsg}</span>
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-violet-500/30 px-4 py-2.5 text-sm font-medium text-[#B4B0C8] transition hover:text-white"
          >
            {t.apkModal.closeBtn}
          </button>
          <button
            type="button"
            onClick={() => setManifestTriggered(true)}
            className="xela-cta-magenta inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
          >
            <Download className="h-4 w-4" />
            {t.apkModal.downloadBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
