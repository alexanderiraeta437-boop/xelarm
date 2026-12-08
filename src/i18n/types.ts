export type Locale = "es" | "en";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  highlight?: string;
}

export interface CookieInventoryRow {
  name: string;
  storageType: string;
  category: string;
  purpose: string;
  duration: string;
}

export interface TranslationDictionary {
  brand: {
    company: string;
    product: string;
    sloganPrimary: string;
    sloganSecondary: string;
  };
  nav: {
    home: string;
    about: string;
    features: string;
    download: string;
    login: string;
    register: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    ctaDownload: string;
    ctaCreateAccount: string;
    trustPill1: string;
    trustPill2: string;
    trustPill3: string;
    mockupNightTitle: string;
    mockupNightSubtitle: string;
    mockupNightNextAlarm: string;
    mockupNightStatus: string;
    mockupNightToggle: string;
    mockupDialTitle: string;
    mockupDialSubtitle: string;
    mockupDialBedtime: string;
    mockupDialWake: string;
    mockupDialSleepGoal: string;
    mockupDialHoursUnit: string;
    mockupDialMinutesUnit: string;
    mockupDialHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    storyTitle: string;
    storyBody1: string;
    storyBody2: string;
    missionTitle: string;
    missionBody: string;
    pillars: {
      encryption: { title: string; badge: string; desc: string };
      sync: { title: string; badge: string; desc: string };
      battery: { title: string; badge: string; desc: string };
    };
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: Array<{
      id: string;
      title: string;
      desc: string;
      tag: string;
    }>;
    comparison: {
      eyebrow: string;
      title: string;
      subtitle: string;
      colFeature: string;
      colWeb: string;
      colApk: string;
      badgeIncluded: string;
      badgeApkOnly: string;
      rows: Array<{
        feature: string;
        detail: string;
        web: boolean;
        apk: boolean;
      }>;
    };
  };
  apkModal: {
    badge: string;
    title: string;
    subtitle: string;
    versionLabel: string;
    sizeLabel: string;
    minAndroidLabel: string;
    packageLabel: string;
    shaLabel: string;
    stepsTitle: string;
    steps: Array<{ title: string; desc: string }>;
    noticeTitle: string;
    noticeBody: string;
    downloadBtn: string;
    downloadingMsg: string;
    closeBtn: string;
  };
  auth: {
    backHome: string;
    phaseNote: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    showPassword: string;
    hidePassword: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    errors: {
      emailInvalid: string;
      passwordTooShort: string;
      passwordMismatch: string;
      nameRequired: string;
      legalRequired: string;
    };
    strength: {
      label: string;
      weak: string;
      fair: string;
      good: string;
      strong: string;
      rules: {
        length: string;
        upperLower: string;
        number: string;
        symbol: string;
      };
    };
    login: {
      title: string;
      subtitle: string;
      rememberMe: string;
      forgotPassword: string;
      submitBtn: string;
      noAccount: string;
      createLink: string;
      previewTitle: string;
      previewBody: string;
    };
    register: {
      title: string;
      subtitle: string;
      legalPrefix: string;
      legalTerms: string;
      legalAnd: string;
      legalPrivacy: string;
      legalCookies: string;
      legalSuffix: string;
      submitBtn: string;
      hasAccount: string;
      loginLink: string;
      previewTitle: string;
      previewBody: string;
    };
  };
  cookiesBanner: {
    title: string;
    description: string;
    policyLink: string;
    acceptAll: string;
    onlyEssential: string;
    customize: string;
    modalTitle: string;
    modalSubtitle: string;
    savePrefs: string;
    alwaysActive: string;
    categories: {
      technical: { title: string; desc: string };
      language: { title: string; desc: string };
      analytics: { title: string; desc: string };
    };
  };
  footer: {
    tagline: string;
    productTitle: string;
    legalTitle: string;
    links: {
      terms: string;
      privacy: string;
      cookies: string;
      cookieSettings: string;
    };
    rights: string;
    phaseBadge: string;
  };
  legalPages: {
    lastUpdatedLabel: string;
    lastUpdatedDate: string;
    backToHome: string;
    tableOfContents: string;
    terms: {
      badge: string;
      title: string;
      subtitle: string;
      sections: LegalSection[];
    };
    privacy: {
      badge: string;
      title: string;
      subtitle: string;
      sections: LegalSection[];
    };
    cookies: {
      badge: string;
      title: string;
      subtitle: string;
      sections: LegalSection[];
      tableHeaders: {
        name: string;
        storage: string;
        category: string;
        purpose: string;
        duration: string;
      };
      inventory: CookieInventoryRow[];
      browsersTitle: string;
      browsers: Array<{ name: string; instructions: string }>;
    };
  };
}
