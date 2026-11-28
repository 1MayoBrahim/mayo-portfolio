import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { inter, spaceGrotesk, jetbrainsMono } from "../fonts";
import { baseMetadata, personJsonLd } from "@/lib/metadata";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { routing } from "@/i18n/routing";
import "../globals.css";

export const metadata = baseMetadata;

export const viewport = {
  themeColor: "#0A0B0D",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type Params = Promise<{ locale: string }>;

function jsonLdSafe(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Params;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html
      lang={locale}
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="grid-overlay antialiased">
        <NextIntlClientProvider>
          <MotionProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-[color:var(--color-signal)] focus:bg-[color:var(--color-ink)] focus:px-3 focus:py-2 focus:text-sm"
            >
              {t("skipToContent")}
            </a>
            <Nav />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: jsonLdSafe(personJsonLd(locale)) }}
            />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
