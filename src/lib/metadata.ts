import type { Metadata } from "next";
import { profile } from "@/data/profile";

const FALLBACK_SITE_URL = "https://mayoportfolio.dev";

function readSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim();
  const value = raw.length > 0 ? raw : FALLBACK_SITE_URL;
  return value.replace(/\/+$/, "");
}

export const siteUrl = readSiteUrl();

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description: profile.tagline,
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    "full-stack developer",
    "software engineer",
    "Next.js",
    "TypeScript",
    "cloud",
    "AI integration",
    "automation",
    "Montréal",
    profile.name,
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: profile.name,
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.tagline,
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
};

export function personJsonLd(locale?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: siteUrl,
    description: profile.tagline,
    ...(locale ? { inLanguage: locale } : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Montréal",
      addressRegion: "QC",
      addressCountry: "CA",
    },
    knowsAbout: [
      "Full-stack web engineering",
      "Cloud & DevOps",
      "AI integration",
      "Automation",
      "Database design",
      "Cybersecurity awareness",
    ],
  };
}
