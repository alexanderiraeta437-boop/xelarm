"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { useI18n } from "@/i18n/I18nProvider";
import { XelarmLogoSVG } from "@/components/visuals/XelarmLogoSVG";
import { previewRegister } from "@/services/authService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function RegisterPage() {
  const { t } = useI18n();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedLegal, setAcceptedLegal] = useState(false); // Unchecked by default (mandatory)

  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirm: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const isNameValid = fullName.trim().length >= 2;
  const isEmailValid = useMemo(() => EMAIL_REGEX.test(email.trim()), [email]);

  const strengthRules = useMemo(() => {
    const length = password.length >= 8;
    const upperLower = /[a-z]/.test(password) && /[A-Z]/.test(password);
    const number = /\d/.test(password);
    const symbol = /[^A-Za-z0-9]/.test(password);
    const score = [length, upperLower, number, symbol].filter(Boolean).length;
    return { length, upperLower, number, symbol, score };
  }, [password]);

  const isPasswordValid = strengthRules.length;
  const isConfirmValid = confirmPassword.length > 0 && confirmPassword === password;
  const canSubmit =
    isNameValid && isEmailValid && isPasswordValid && isConfirmValid && acceptedLegal;

  const strengthMeta = useMemo(() => {
    switch (strengthRules.score) {
      case 0:
      case 1:
        return { label: t.auth.strength.weak, barColor: "bg-pink-500", width: "w-1/4" };
      case 2:
        return { label: t.auth.strength.fair, barColor: "bg-amber-400", width: "w-2/4" };
      case 3:
        return { label: t.auth.strength.good, barColor: "bg-[#8B5CF6]", width: "w-3/4" };
      default:
        return {
          label: t.auth.strength.strong,
          barColor: "bg-gradient-to-r from-[#8B5CF6] to-[#EC4899]",
          width: "w-full",
        };
    }
  }, [strengthRules.score, t]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, password: true, confirm: true });
    if (!canSubmit) return;
    await previewRegister({
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      acceptedLegal,
    });
    setSubmitted(true);
  };

  return (
    <section className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-lg flex-col justify-center px-4 py-12">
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
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#D946EF] uppercase">
              Xela ID
            </span>
            <h1 className="text-xl font-bold text-white sm:text-2xl">{t.auth.register.title}</h1>
          </div>
        </div>
        <p className="mt-2.5 text-sm leading-relaxed text-[#B4B0C8]">{t.auth.register.subtitle}</p>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Full Name */}
          <div>
            <label htmlFor="reg-name" className="block text-xs font-semibold text-white">
              {t.auth.fullNameLabel}
            </label>
            <div className="relative mt-1.5">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                placeholder={t.auth.fullNamePlaceholder}
                className={`w-full rounded-xl border bg-[#07060E]/75 py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#B4B0C8]/50 focus:outline-none ${
                  touched.name && !isNameValid
                    ? "border-pink-500/80 focus:border-pink-400"
                    : "border-violet-500/30 focus:border-[#8B5CF6]"
                }`}
              />
            </div>
            {touched.name && !isNameValid && (
              <p className="mt-1.5 text-xs text-pink-300">{t.auth.errors.nameRequired}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="reg-email" className="block text-xs font-semibold text-white">
              {t.auth.emailLabel}
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                placeholder={t.auth.emailPlaceholder}
                className={`w-full rounded-xl border bg-[#07060E]/75 py-2.5 pr-4 pl-10 text-sm text-white placeholder-[#B4B0C8]/50 focus:outline-none ${
                  touched.email && !isEmailValid
                    ? "border-pink-500/80 focus:border-pink-400"
                    : "border-violet-500/30 focus:border-[#8B5CF6]"
                }`}
              />
            </div>
            {touched.email && !isEmailValid && (
              <p className="mt-1.5 text-xs text-pink-300">{t.auth.errors.emailInvalid}</p>
            )}
          </div>

          {/* Password + Strength Meter */}
          <div>
            <label htmlFor="reg-password" className="block text-xs font-semibold text-white">
              {t.auth.passwordLabel}
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setTouched((p) => ({ ...p, password: true }))}
                placeholder={t.auth.passwordPlaceholder}
                className={`w-full rounded-xl border bg-[#07060E]/75 py-2.5 pr-11 pl-10 text-sm text-white placeholder-[#B4B0C8]/50 focus:outline-none ${
                  touched.password && !isPasswordValid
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

            {/* Password Strength Bar & Criteria */}
            {password.length > 0 && (
              <div className="mt-2.5 rounded-xl border border-violet-500/20 bg-[#07060E]/65 p-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#B4B0C8]">{t.auth.strength.label}</span>
                  <span className="font-semibold text-white">{strengthMeta.label}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-violet-950/70">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${strengthMeta.barColor} ${strengthMeta.width}`}
                  />
                </div>
                <ul className="mt-2.5 grid grid-cols-2 gap-1.5 text-[11px]">
                  {[
                    { ok: strengthRules.length, label: t.auth.strength.rules.length },
                    { ok: strengthRules.upperLower, label: t.auth.strength.rules.upperLower },
                    { ok: strengthRules.number, label: t.auth.strength.rules.number },
                    { ok: strengthRules.symbol, label: t.auth.strength.rules.symbol },
                  ].map((rule) => (
                    <li
                      key={rule.label}
                      className={`flex items-center gap-1.5 ${
                        rule.ok ? "text-violet-200" : "text-[#B4B0C8]/65"
                      }`}
                    >
                      <Check
                        className={`h-3 w-3 shrink-0 ${
                          rule.ok ? "text-[#EC4899]" : "text-[#B4B0C8]/35"
                        }`}
                      />
                      <span>{rule.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="reg-confirm" className="block text-xs font-semibold text-white">
              {t.auth.confirmPasswordLabel}
            </label>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8B5CF6]" />
              <input
                id="reg-confirm"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  setSubmitted(false);
                }}
                onBlur={() => setTouched((p) => ({ ...p, confirm: true }))}
                placeholder={t.auth.confirmPasswordPlaceholder}
                className={`w-full rounded-xl border bg-[#07060E]/75 py-2.5 pr-11 pl-10 text-sm text-white placeholder-[#B4B0C8]/50 focus:outline-none ${
                  touched.confirm && !isConfirmValid
                    ? "border-pink-500/80 focus:border-pink-400"
                    : "border-violet-500/30 focus:border-[#8B5CF6]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={showConfirm ? t.auth.hidePassword : t.auth.showPassword}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-md p-1 text-[#B4B0C8] transition hover:text-white"
              >
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {touched.confirm && !isConfirmValid && (
              <p className="mt-1.5 text-xs text-pink-300">{t.auth.errors.passwordMismatch}</p>
            )}
          </div>

          {/* Mandatory Unchecked Legal Consent Checkbox */}
          <div className="rounded-xl border border-violet-500/25 bg-[#07060E]/65 p-3.5">
            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#B4B0C8]">
              <input
                id="reg-legal-checkbox"
                type="checkbox"
                checked={acceptedLegal}
                onChange={(e) => setAcceptedLegal(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-violet-500/50 bg-[#07060E] accent-[#EC4899]"
              />
              <span>
                {t.auth.register.legalPrefix}
                <Link
                  href="/terminos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D946EF] underline underline-offset-2 hover:text-white"
                >
                  {t.auth.register.legalTerms}
                </Link>
                {t.auth.register.legalAnd}
                <Link
                  href="/privacidad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D946EF] underline underline-offset-2 hover:text-white"
                >
                  {t.auth.register.legalPrivacy}
                </Link>
                {t.auth.register.legalAnd}
                <Link
                  href="/cookies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D946EF] underline underline-offset-2 hover:text-white"
                >
                  {t.auth.register.legalCookies}
                </Link>
                {t.auth.register.legalSuffix}
              </span>
            </label>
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
            {t.auth.register.submitBtn}
          </button>
        </form>

        {submitted && (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-fuchsia-500/40 bg-fuchsia-500/15 p-3.5 text-xs">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EC4899]" />
            <div>
              <div className="font-semibold text-white">{t.auth.register.previewTitle}</div>
              <p className="mt-0.5 leading-relaxed text-fuchsia-100/90">
                {t.auth.register.previewBody}
              </p>
            </div>
          </div>
        )}

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-violet-500/20 bg-[#07060E]/60 px-3 py-2 text-[11px] text-[#B4B0C8]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#8B5CF6]" />
          <span>{t.auth.phaseNote}</span>
        </div>

        <p className="mt-5 text-center text-xs text-[#B4B0C8]">
          {t.auth.register.hasAccount}{" "}
          <Link href="/login" className="font-semibold text-[#D946EF] hover:text-white">
            {t.auth.register.loginLink}
          </Link>
        </p>
      </div>
    </section>
  );
}
