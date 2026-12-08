"use client";

import React from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { LegalDocumentShell } from "@/components/legal/LegalDocumentShell";

export default function PrivacyPage() {
  const { t } = useI18n();

  return (
    <LegalDocumentShell
      badge={t.legalPages.privacy.badge}
      title={t.legalPages.privacy.title}
      subtitle={t.legalPages.privacy.subtitle}
      sections={t.legalPages.privacy.sections}
    />
  );
}
