import type { TranslationDictionary } from "./types";

export const en: TranslationDictionary = {
  brand: {
    company: "Xela",
    product: "Xelarm",
    sloganPrimary: "Innovation that protects you",
    sloganSecondary: "Your security, in your hands",
  },
  nav: {
    home: "Home",
    about: "About Xela",
    features: "Features",
    download: "Download Xelarm",
    login: "Sign in",
    register: "Create account",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  hero: {
    badge: "Xela Ecosystem · Architecture v1.0.0",
    title: "Xelarm — Smart alarms, always with you",
    subtitle: "Your security, in your hands",
    description:
      "Chronometric precision, sleep cycles calibrated to the minute, and encrypted synchronization engineered by Xela. Drag the live dial to experience the fluidity of our interface.",
    ctaDownload: "Download APK v1.0.0",
    ctaCreateAccount: "Create free account",
    trustPill1: "End-to-end encryption",
    trustPill2: "Zero ads or trackers",
    trustPill3: "Web + Android APK",
    mockupNightTitle: "Xela Night Mode",
    mockupNightSubtitle: "Silent cycle guardian",
    mockupNightNextAlarm: "Next alarm",
    mockupNightStatus: "Protection active",
    mockupNightToggle: "Smart alarm",
    mockupDialTitle: "Circular Sleep Dial",
    mockupDialSubtitle: "Drag the moon or the bell",
    mockupDialBedtime: "Bedtime",
    mockupDialWake: "Wake up",
    mockupDialSleepGoal: "Total rest",
    mockupDialHoursUnit: "hr",
    mockupDialMinutesUnit: "min",
    mockupDialHint: "Real-time interactive demo · 24h",
  },
  about: {
    eyebrow: "Trusted Engineering",
    title: "About Xela",
    lead: "Innovation that protects you in every second of your day.",
    storyTitle: "Our story and purpose",
    storyBody1:
      "Xela was founded on a clear conviction: the everyday tools guarding your time and rest deserve the same technical rigor as mission-critical security systems. Too many alarm apps sacrifice reliability, invade your privacy with bloated telemetry, or fail right when punctuality matters most.",
    storyBody2:
      "Xelarm brings that philosophy to life: a lightweight, visually precise ecosystem built to run reliably on both your Android device and your web status portal, keeping your schedules under your complete control.",
    missionTitle: "Mission of digital security and punctuality",
    missionBody:
      "To safeguard the continuity of your daily routine through clear interfaces, resilient cloud synchronization, and minimal battery draw—ensuring every scheduled minute responds with mathematical accuracy.",
    pillars: {
      encryption: {
        title: "Encryption & Active Privacy",
        badge: "AES-256 / TLS 1.3",
        desc: "Your Xela ID credentials and alarm schedules travel encrypted and remain strictly isolated per account—never sold, profiled, or monetized.",
      },
      sync: {
        title: "Cloud Synchronization",
        badge: "Cross-device",
        desc: "Inspect your active alarms and verify sync status from any web browser while your Android app triggers native alerts reliably on time.",
      },
      battery: {
        title: "Ultra-Low Battery Draw",
        badge: "Native Wake Engine",
        desc: "Powered by exact OS scheduling APIs to eliminate unnecessary background wake-locks and preserve battery health overnight.",
      },
    },
  },
  features: {
    eyebrow: "Ecosystem Capabilities",
    title: "Core Features",
    subtitle:
      "Every Xelarm module blends high-legibility nocturnal aesthetics with responsive tactile precision.",
    cards: [
      {
        id: "custom-alarms",
        title: "Customizable alarms",
        desc: "Configure sleep cycles, recurring weekdays, clear labels, and smooth wake windows using the 24-hour circular dial.",
        tag: "Precision",
      },
      {
        id: "realtime-notifications",
        title: "Real-time notifications",
        desc: "High-priority local Android alerts with bedtime wind-down reminders and instant schedule status confirmations.",
        tag: "Punctuality",
      },
      {
        id: "multisync",
        title: "Multi-device sync",
        desc: "Keep continuous backups of your schedules between the Xela ID web portal and your mobile app so your routine is never lost.",
        tag: "Xela Cloud",
      },
      {
        id: "max-security",
        title: "Maximum security",
        desc: "Hardened session validation, zero third-party ad trackers, and full ownership over your personal account data.",
        tag: "Protection",
      },
      {
        id: "modern-ui",
        title: "Modern nocturnal UI",
        desc: "Dark translucent glass surfaces engineered to prevent nighttime eye strain alongside tabular numeric clocks.",
        tag: "Night UX",
      },
      {
        id: "web-and-apk",
        title: "Available on Web & APK",
        desc: "Accessible web portal from any desktop or phone, paired with an official signed Android APK for direct native execution.",
        tag: "Cross-platform",
      },
    ],
    comparison: {
      eyebrow: "Functional Transparency",
      title: "Web Version vs. Android APK App",
      subtitle:
        "See exactly what you can manage in the web portal and which native capabilities the Android app unlocks.",
      colFeature: "Capability",
      colWeb: "Web Version",
      colApk: "Android APK App",
      badgeIncluded: "Included",
      badgeApkOnly: "APK Native",
      rows: [
        {
          feature: "Official Xela information & product guide",
          detail: "Documentation, architecture overview & legal center",
          web: true,
          apk: true,
        },
        {
          feature: "Direct download of APK v1.0.0 installer",
          detail: "Requirements check & step-by-step setup guide",
          web: true,
          apk: false,
        },
        {
          feature: "Xela ID account registration & management",
          detail: "Secure sign-up and session control",
          web: true,
          apk: true,
        },
        {
          feature: "View alarms & cloud sync status",
          detail: "Remote inspection of backed-up schedules",
          web: true,
          apk: true,
        },
        {
          feature: "Create, modify & toggle native alarms",
          detail: "Exact alarm scheduling on Android OS",
          web: false,
          apk: true,
        },
        {
          feature: "Precision Stopwatch & Countdown Timer",
          detail: "Lap tracking and instant audio alerts",
          web: false,
          apk: true,
        },
        {
          feature: "Calendar, Reminders & Sleep Statistics",
          detail: "Adherence history and weekly rest insights",
          web: false,
          apk: true,
        },
        {
          feature: "High-priority local alarm notifications",
          detail: "Reliable audible alerts even completely offline",
          web: false,
          apk: true,
        },
      ],
    },
  },
  apkModal: {
    badge: "Official Android Installer",
    title: "Download Xelarm APK v1.0.0",
    subtitle:
      "Follow this verified guide to safely install Xelarm on your Android smartphone.",
    versionLabel: "Version",
    sizeLabel: "Estimated size",
    minAndroidLabel: "Minimum OS",
    packageLabel: "Package ID",
    shaLabel: "SHA-256 Digest",
    stepsTitle: "Step-by-step installation guide",
    steps: [
      {
        title: "1. Download the official package",
        desc: "Save xelarm-v1.0.0.apk into the Downloads folder on your Android device.",
      },
      {
        title: "2. Allow trusted installation source",
        desc: "When opening the file, Android will prompt to allow 'Install unknown apps' for your browser or file manager. Enable it solely for this installation.",
      },
      {
        title: "3. Grant exact alarm permissions",
        desc: "On first launch, allow Notifications and 'Alarms & reminders', and exempt Xelarm from aggressive battery optimization to ensure pinpoint punctuality.",
      },
    ],
    noticeTitle: "Build status — Phase 1",
    noticeBody:
      "This delivery covers the Public Web Portal (Phase 1). The signed Android binary APK will be compiled and linked during Capacitor Android packaging in Phase 3.",
    downloadBtn: "Generate v1.0.0 download manifest",
    downloadingMsg:
      "Preparing Xelarm v1.0.0 build manifest (com.xela.xelarm). Binary link activates upon Phase 3 native packaging.",
    closeBtn: "Close guide",
  },
  auth: {
    backHome: "Back to home",
    phaseNote: "Validated interface · Live Xela ID backend connection arrives in Phase 2.",
    emailLabel: "Email address",
    emailPlaceholder: "name@email.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Minimum 8 characters",
    showPassword: "Show password",
    hidePassword: "Hide password",
    fullNameLabel: "Full name",
    fullNamePlaceholder: "e.g. Sophia Bennett",
    confirmPasswordLabel: "Confirm password",
    confirmPasswordPlaceholder: "Re-enter your password",
    errors: {
      emailInvalid: "Please enter a valid email address (e.g. user@domain.com).",
      passwordTooShort: "Password must be at least 8 characters long.",
      passwordMismatch: "Passwords do not match.",
      nameRequired: "Please enter your full name (at least 2 characters).",
      legalRequired: "You must accept the legal agreements to continue.",
    },
    strength: {
      label: "Password strength",
      weak: "Weak",
      fair: "Fair",
      good: "Good",
      strong: "Strong",
      rules: {
        length: "At least 8 characters",
        upperLower: "Uppercase & lowercase letters",
        number: "At least one number",
        symbol: "One special character (!@#$%)",
      },
    },
    login: {
      title: "Sign in to Xela ID",
      subtitle: "Access your synced alarms and check device synchronization status.",
      rememberMe: "Keep me signed in on this device",
      forgotPassword: "Forgot your password?",
      submitBtn: "Sign in",
      noAccount: "Don't have a Xela ID account yet?",
      createLink: "Create free account",
      previewTitle: "Local validation complete",
      previewBody:
        "Your inputs passed real-time validation. Live cloud authentication with Xela servers will be enabled in Phase 2.",
    },
    register: {
      title: "Create your Xela ID",
      subtitle: "Protect your schedules with encrypted sync between the web and Android.",
      legalPrefix: "I have read and agree to the ",
      legalTerms: "Terms and Conditions",
      legalAnd: ", ",
      legalPrivacy: "Privacy Policy",
      legalCookies: "Cookie Policy",
      legalSuffix: " of Xela / Xelarm.",
      submitBtn: "Create free account",
      hasAccount: "Already have a Xela ID account?",
      loginLink: "Sign in",
      previewTitle: "Registration validated in preview mode",
      previewBody:
        "All form fields and mandatory legal consent were verified. Persistent database registration will be connected in Phase 2.",
    },
  },
  cookiesBanner: {
    title: "Privacy & cookie preferences on Xelarm",
    description:
      "We use essential local storage to remember your session and preferred language. You may accept all categories, restrict to essential storage, or customize your preferences at any time.",
    policyLink: "Read Cookie Policy",
    acceptAll: "Accept all",
    onlyEssential: "Essential only",
    customize: "Customize cookies",
    modalTitle: "Cookie & Storage Preferences",
    modalSubtitle:
      "Choose which storage categories you authorize in this browser. Your choice is saved locally and can be updated whenever you wish.",
    savePrefs: "Save preferences",
    alwaysActive: "Always active",
    categories: {
      technical: {
        title: "Technical & Session Storage",
        desc: "Strictly necessary for navigation stability, form integrity, and storing your privacy consent selection.",
      },
      language: {
        title: "Language Preferences (ES / EN)",
        desc: "Remembers your selected display language across visits without needing to switch every time.",
      },
      analytics: {
        title: "Anonymized Technical Analytics",
        desc: "Aggregated, non-identifying performance metrics used solely to improve interface responsiveness and stability.",
      },
    },
  },
  footer: {
    tagline: "Innovation that protects you · Your security, in your hands.",
    productTitle: "Xelarm Ecosystem",
    legalTitle: "Legal & Privacy",
    links: {
      terms: "Terms and Conditions",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      cookieSettings: "Cookie settings",
    },
    rights: "© 2026 Xela. All rights reserved for Xela and Xelarm.",
    phaseBadge: "Phase 1 Delivery · Public Web & Legal Framework",
  },
  legalPages: {
    lastUpdatedLabel: "Last updated:",
    lastUpdatedDate: "December 8, 2026",
    backToHome: "Back to Xelarm",
    tableOfContents: "Table of contents",
    terms: {
      badge: "Binding Legal Agreement",
      title: "Terms and Conditions of Use",
      subtitle:
        "General terms governing access to and use of the Xelarm web portal, Xela ID accounts, and mobile software developed by Xela.",
      sections: [
        {
          id: "objeto",
          title: "1. Scope of the Xelarm Service",
          paragraphs: [
            "These Terms and Conditions govern access to, browsing of, and use of the Xelarm digital platform (hereinafter, the 'Service'), operated and engineered under the Xela technology brand. The Service encompasses the informational and status web portal, the unified Xela ID identity system, and, in its native release, the Xelarm Android application.",
            "Xelarm is designed as a personal time-management tool for intelligent alarm scheduling, sleep cycle planning, and cross-device schedule synchronization authorized by the user.",
          ],
        },
        {
          id: "registro",
          title: "2. Xela ID Registration and Account Security",
          paragraphs: [
            "To access cloud backup and synchronization capabilities, you must create a Xela ID account using a valid email address and a strong password. You represent that all registration information provided is accurate and kept up to date.",
            "Safeguarding your login credentials is your sole responsibility. Xela recommends using a unique password and never sharing access with third parties. Any action performed under an authenticated session will be attributed to the account holder unless prior security compromise has been reported.",
          ],
          bullets: [
            "Users must be at least 14 years old or possess verifiable parental/guardian authorization as required by applicable local law.",
            "Xela reserves the right to temporarily suspend accounts upon reasonable evidence of automated abuse, unauthorized intrusion, or impersonation.",
          ],
        },
        {
          id: "propiedad",
          title: "3. Intellectual Property of Xela",
          paragraphs: [
            "All components comprising Xelarm—including without limitation source code, custom SVG vector graphics (the Xelarm shield emblem, crescent moon, and interactive circular sleep dial), interface design, stylesheets, software architecture, copy, the 'Xela' and 'Xelarm' wordmarks, and the slogans 'Innovation that protects you' and 'Your security, in your hands'—are the exclusive property of Xela or are lawfully licensed.",
            "Unauthorized reproduction, reverse engineering, redistribution of modified APK packages, or commercial exploitation of Xela's visual identity without prior written consent is strictly prohibited.",
          ],
        },
        {
          id: "uso-permitido",
          title: "4. Permitted Use and Restrictions",
          paragraphs: [
            "You agree to use Xelarm solely for lawful personal purposes in good faith. You may not attempt to overload infrastructure, circumvent authentication controls, or distribute tampered copies of the Android installer outside official Xela channels.",
          ],
        },
        {
          id: "disponibilidad",
          title: "5. Service Availability and Evolution",
          paragraphs: [
            "Xela employs high-availability engineering practices to keep the web portal and sync infrastructure operating continuously. However, scheduled maintenance windows, security patches, or force majeure events beyond Xela's reasonable control may cause temporary interruptions.",
          ],
        },
        {
          id: "limitacion-responsabilidad",
          title: "6. Explicit Limitation of Liability (Critical Alarms)",
          highlight:
            "CRITICAL USAGE NOTICE: Xelarm is a personal digital assistance tool and is not a substitute for medical devices, emergency dispatch systems, industrial safety equipment, or redundant life-critical alert mechanisms.",
          paragraphs: [
            "You expressly understand and agree that the timely execution of any alarm on a mobile handset or web browser depends on hardware and operating-system factors outside Xela's direct control. Specifically, Xela shall not be liable for missed, delayed, or silenced alarms resulting from:",
          ],
          bullets: [
            "Complete battery depletion, powered-off hardware, or device electrical failure.",
            "Activation of extreme battery-saver modes, aggressive OEM battery optimization, or Android background execution restrictions.",
            "User denial or revocation of essential Android OS permissions such as 'Alarms & reminders', 'Notifications', or 'Display over other apps'.",
            "System-level 'Do Not Disturb' overrides, muted alarm audio channels, overnight OS updates, or network outages affecting pending cloud syncs.",
          ],
        },
        {
          id: "modificaciones",
          title: "7. Modifications to These Terms",
          paragraphs: [
            "Xela may update these Terms and Conditions when introducing new features (such as live cloud synchronization or native Android packaging) or to comply with regulatory updates. Material changes will be announced in advance via the web portal or Xela ID account notifications.",
          ],
        },
        {
          id: "legislacion",
          title: "8. Governing Law and Jurisdiction",
          paragraphs: [
            "These Terms shall be construed in accordance with applicable digital contracting standards and consumer protection statutes governing Xela or the user's primary residence, submitting unresolved disputes to competent courts following a good-faith amicable resolution period.",
          ],
        },
      ],
    },
    privacy: {
      badge: "Personal Data Protection",
      title: "Privacy Policy",
      subtitle:
        "Complete transparency into how Xela collects, encrypts, processes, and safeguards your data across Xelarm.",
      sections: [
        {
          id: "responsable",
          title: "1. Data Controller",
          paragraphs: [
            "The data controller responsible for personal information processed through the Xelarm web portal and application is Xela, creator of Xelarm ('Innovation that protects you'). For any privacy inquiry, you may contact Xela through the official support channels inside your account.",
          ],
        },
        {
          id: "datos-recopilados",
          title: "2. Data We Collect",
          paragraphs: [
            "Xelarm adheres to strict data minimization: we only collect and process the information strictly required to deliver smart alarm scheduling and cross-device synchronization.",
          ],
          bullets: [
            "Xela ID identity details: display name or alias and email address.",
            "Internal technical identifiers: unique user ID (UUID) and encrypted session tokens.",
            "Functional schedule data: bedtime and wake-up timestamps, recurrence weekdays, alarm labels, and active toggle states.",
            "Interface preferences: selected display language (Spanish or English) and local storage consent choices.",
          ],
        },
        {
          id: "finalidad",
          title: "3. Purpose and Legal Basis of Processing",
          paragraphs: [
            "Your data is processed exclusively to: (a) create and authenticate your Xela ID account; (b) synchronize alarm configurations between the web portal and your Android device; (c) maintain service security and integrity; and (d) remember your language and privacy preferences.",
            "Xela does NOT sell, rent, or disclose your personal data to advertising networks, data brokers, or unrelated third parties.",
          ],
        },
        {
          id: "cifrado-seguridad",
          title: "4. Encryption and Storage Security",
          paragraphs: [
            "All communications between your device and Xela services are protected in transit using TLS 1.3 encryption. Passwords are processed strictly via one-way salted cryptographic hashing so no Xela personnel can ever read your plaintext password.",
            "Synchronized alarm records enforce strict per-user access isolation and encrypted-at-rest backups (AES-256).",
          ],
        },
        {
          id: "derechos",
          title: "5. User Rights (Access, Rectification, Permanent Deletion)",
          paragraphs: [
            "As the owner of your personal data, you retain full control at all times and may exercise the following rights:",
          ],
          bullets: [
            "Access: inspect what personal details and synced alarm schedules are associated with your Xela ID.",
            "Rectification: update your display name, email address, or inaccurate schedule records.",
            "Permanent deletion (Right to erasure): request complete, irreversible deletion of your Xela ID account and all associated synced schedules.",
            "Objection & Portability: restrict optional processing (such as technical analytics) and export your schedules in a structured format.",
          ],
        },
        {
          id: "retencion",
          title: "6. Data Retention Periods",
          paragraphs: [
            "We retain your account details and synchronized alarms for as long as your Xela ID remains active. Upon a confirmed permanent deletion request, personal data is purged from active systems within a maximum of 30 calendar days unless retention is mandated by law.",
            "Data stored exclusively locally in your browser (such as language or cookie consent preferences) remains under your immediate control and can be cleared at any moment via browser settings.",
          ],
        },
      ],
    },
    cookies: {
      badge: "Local Storage & Cookies",
      title: "Cookie Policy",
      subtitle:
        "Full technical breakdown of every cookie and localStorage key used by Xelarm, its purpose, retention, and browser controls.",
      sections: [
        {
          id: "que-son",
          title: "1. What are cookies and browser localStorage?",
          paragraphs: [
            "Cookies are small text files stored by your browser to preserve state between page loads or sessions. Alongside cookies, modern web applications utilize browser localStorage—a sandboxed storage space on your own device used to remember preferences like display language or consent choices without transmitting unnecessary payloads on every HTTP request.",
            "Xelarm follows a minimalist, privacy-first architecture: we deploy zero advertising cookies and zero cross-site third-party tracking scripts.",
          ],
        },
        {
          id: "categorias",
          title: "2. Categories used on Xelarm",
          paragraphs: [
            "We organize browser storage into three transparent categories that you can inspect or adjust anytime via the 'Cookie settings' link in the footer:",
          ],
          bullets: [
            "Technical / Session (Essential): required for form integrity, interface stability, and remembering your privacy banner choice.",
            "Language Preferences (Functional): remembers whether you prefer viewing Xelarm in Spanish (ES) or English (EN).",
            "Technical Analytics (Optional): only active if explicitly enabled; collects anonymized load and UI responsiveness metrics.",
          ],
        },
        {
          id: "inventario",
          title: "3. Detailed inventory of cookies and localStorage keys",
          paragraphs: [
            "The table below documents every storage key currently used or reserved by the Xelarm web platform:",
          ],
        },
      ],
      tableHeaders: {
        name: "Key / Name",
        storage: "Mechanism",
        category: "Category",
        purpose: "Technical purpose",
        duration: "Duration",
      },
      inventory: [
        {
          name: "xelarm_cookie_consent",
          storageType: "localStorage",
          category: "Technical / Essential",
          purpose:
            "Stores your cookie preference flags (essential, language, analytics) and consent timestamp.",
          duration: "Persistent (until cleared)",
        },
        {
          name: "xelarm_locale",
          storageType: "localStorage",
          category: "Language Preferences",
          purpose:
            "Stores your chosen display language ('es' or 'en') for instant zero-reload switching.",
          duration: "Persistent (when Preferences enabled)",
        },
        {
          name: "xelarm_session_token",
          storageType: "HttpOnly Cookie (Phase 2)",
          category: "Technical / Session",
          purpose:
            "Reserved for maintaining an authenticated Xela ID session securely.",
          duration: "Session / 7 days",
        },
        {
          name: "xelarm_perf_metrics",
          storageType: "localStorage",
          category: "Analytics (Optional)",
          purpose:
            "Records aggregated rendering timings of interactive UI components without personal identifiers.",
          duration: "30 days (only if Analytics accepted)",
        },
      ],
      browsersTitle: "4. How to disable or clear cookies and localStorage in your browser",
      browsers: [
        {
          name: "Google Chrome / Chromium / Brave",
          instructions:
            "Settings > Privacy and security > Third-party cookies & site data > See all site data and permissions > search this domain and click Remove.",
        },
        {
          name: "Mozilla Firefox",
          instructions:
            "Settings > Privacy & Security > Cookies and Site Data > Manage Data > select the Xelarm site and click Remove Selected.",
        },
        {
          name: "Safari (macOS & iOS)",
          instructions:
            "Settings or Preferences > Privacy > Manage Website Data > search for Xelarm and click Remove.",
        },
        {
          name: "Microsoft Edge",
          instructions:
            "Settings > Cookies and site permissions > Manage and delete cookies and site data > See all cookies and site data.",
        },
      ],
    },
  },
};
