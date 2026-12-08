"use client";

import React from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";

export default function TermsPage() {
  const { t } = useI18n();

  return (
    <LegalDocumentShell
      badge={t.legalPages.terms.badge}
      title={t.legalPages.terms.title}
      subtitle={t.legalPages.terms.subtitle}
      sections={t.legalPages.terms.sections}
    />
  );
}
