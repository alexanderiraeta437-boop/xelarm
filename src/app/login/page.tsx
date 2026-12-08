"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { XelarmLogoSVG } from "@/components/visuals/XelarmLogoSVG";
import { previewLogin } from "@/services/authService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function LoginPage() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [touchedEmail, setTouchedEmail] = useState(false);
  const [touchedPassword, setTouchedPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isEmailValid = useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);
  const isPasswordValid = password.length >= 8;
  const canSubmit = isEmailValid && isPasswordValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouchedEmail(true);
    setTouchedPassword(true);
    if (!canSubmit) return;
    await previewLogin({ email: email.trim(), password });
    setSubmitted(true);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-md flex-col justify-center px-4 py-12">
      <Link
        href="/"
        className="mb-6 inline-flex w-fit items-center gap-2 text-xs font-medium text-[#B4B0C8] transition hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {t.auth.backHome}
      </Link>

      <div className="xela-glass animate-kinetic-reveal rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <XelarmLogoSVG size={38} animate={true} />
          <div>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#8B5CF6] uppercase">
              Xela ID
            </span>
            <h1 className="text-xl font-bold text-white sm:text-2xl">{t.auth.login.title}</h1>
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[#B4B0C8]">{t.auth.login.subtitle}</p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Email */}
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold text-white">
              {t.auth.emailLabel}
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setTouchedEmail(true)}
                placeholder={t.auth.emailPlaceholder}
                className={`w-full rounded-xl border bg-[#07060E]/75 py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#B4B0C8]/50 focus:outline-none ${
                  touchedEmail && !isEmailValid
                    ? "border-pink-500/80 focus:border-pink-400"
                    : "border-violet-500/30 focus:border-[#8B5CF6]"
                }`}
              />
            </div>
            {touchedEmail && !isEmailValid && (
              <p className="mt-1.5 text-xs text-pink-300">{t.auth.errors.emailInvalid}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold text-white">
              {t.auth.passwordLabel}
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setTouchedPassword(true)}
                placeholder={t.auth.passwordPlaceholder}
                className={`w-full rounded-xl border bg-[#07060E]/75 py-2.5 pr-11 pl-10 text-sm text-white placeholder-[#B4B0C8]/50 focus:outline-none ${
                  touchedPassword && !isPasswordValid
                    ? "border-pink-500/80 focus:border-pink-400"
                    : "border-violet-500/30 focus:border-[#8B5CF6]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? t.auth.hidePassword : t.auth.showPassword}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-[#B4B0C8] transition hover:text-white"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {touchedPassword && !isPasswordValid && (
              <p className="mt-1.5 text-xs text-pink-300">{t.auth.errors.passwordTooShort}</p>
            )}
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex cursor-pointer items-center gap-2 text-[#B4B0C8]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-violet-500/40 bg-[#07060E] accent-[#D946EF]"
              />
              {t.auth.login.rememberMe}
            </label>
            <span className="text-violet-300/80">{t.auth.login.forgotPassword}</span>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className={`w-full rounded-xl py-3 text-sm font-semibold text-white transition ${
              canSubmit
                ? "xela-cta-magenta cursor-pointer"
                : "cursor-not-allowed border border-violet-500/20 bg-violet-950/40 text-[#B4B0C8]/50"
            }`}
          >
            {t.auth.login.submitBtn}
          </button>
        </form>

        {submitted && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-fuchsia-500/40 bg-fuchsia-500/15 p-3.5 text-xs">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EC4899]" />
            <div>
              <div className="font-semibold text-white">{t.auth.login.previewTitle}</div>
              <p className="mt-0.5 leading-relaxed text-fuchsia-100/90">
                {t.auth.login.previewBody}
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-violet-500/20 bg-[#07060E]/60 px-3 py-2 text-[11px] text-[#B4B0C8]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
          <span>{t.auth.phaseNote}</span>
        </div>

        <p className="mt-5 text-center text-xs text-[#B4B0C8]">
          {t.auth.login.noAccount}{" "}
          <Link href="/registro" className="font-semibold text-[#D946EF] hover:text-white">
            {t.auth.login.createLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
