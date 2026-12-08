import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { I18nProvider } from "@/i18n/I18nProvider";
import { CookieConsentProvider } from "@/components/legal/CookieBanner";
import { StarfieldNebulaBackground } from "@/components/visuals/StarfieldNebulaBackground";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Xelarm by Xela — Alarmas inteligentes, siempre contigo",
  description:
    "Xelarm de Xela: precisión cronométrica, ciclos de descanso calibrados y sincronización segura entre Web y Android APK. Innovación que te protege.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased selection:bg-[#D946EF]/35 selection:text-white">
        <I18nProvider>
          <CookieConsentProvider>
            <StarfieldNebulaBackground />
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1 pt-16">{children}</main>
              <Footer />
            </div>
          </CookieConsentProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
