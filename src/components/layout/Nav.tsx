"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { motion, useScroll, useTransform } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { useParams, useRouter } from "next/navigation";
import { contactHref, navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { CoordLabel } from "@/components/ui/CoordLabel";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function Nav() {
  const t = useTranslations("common");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();
  const params = useParams<{ locale: string }>();
  const currentLocale = (params?.locale as "fr" | "en") ?? routing.defaultLocale;
  const otherLocale = currentLocale === "fr" ? "en" : "fr";

  const switchLocale = () => {
    router.push(`/${otherLocale}${pathname}`);
  };
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-[color:var(--color-ink)]/80 backdrop-blur-md border-b border-[color:var(--color-line)]"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
          <span
            aria-hidden
            className="grid h-7 w-7 place-items-center border border-[color:var(--color-line-strong)] text-[color:var(--color-signal)] transition-colors group-hover:border-[color:var(--color-signal)]"
          >
            <span className="mono text-[10px] leading-none">BM</span>
          </span>
          <span className="hidden sm:flex flex-col leading-tight">
            <span className="text-sm font-medium tracking-wide">{profile.name}</span>
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--color-muted)]">
              {profile.role}
            </span>
          </span>
        </Link>

        <nav aria-label={tNav("ariaLabel")}>
          <ul className="flex items-center gap-4 sm:gap-7">
            {navItems.slice(1).map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="group relative inline-flex items-center gap-1.5 text-sm text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-text)]"
                >
                  <span
                    aria-hidden
                    className="mono hidden text-[10px] text-[color:var(--color-muted)] group-hover:text-[color:var(--color-signal)] sm:inline"
                  >
                    {item.id}
                  </span>
                  <span>{tNav("selectedWork")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <CoordLabel label={t("openToWork")} tone="signal" className="hidden lg:inline-flex" />
          <button
            type="button"
            onClick={switchLocale}
            aria-label={otherLocale === "fr" ? "Changer pour le français" : "Switch to English"}
            className="mono inline-flex h-9 min-w-[34px] items-center justify-center border border-[color:var(--color-line-strong)] px-2 text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-muted)] transition-colors hover:border-[color:var(--color-signal)] hover:text-[color:var(--color-signal)]"
          >
            {otherLocale.toUpperCase()}
          </button>
          <a
            href={contactHref}
            className="mono inline-flex h-9 items-center border border-[color:var(--color-line-strong)] px-3 text-[11px] uppercase tracking-[0.2em] text-[color:var(--color-text)] transition-colors hover:border-[color:var(--color-signal)] hover:text-[color:var(--color-signal)]"
          >
            {t("getInTouch")}
          </a>
        </div>
      </div>

      <motion.div
        aria-hidden
        style={{ width: progressWidth }}
        className="h-px origin-left bg-[color:var(--color-signal)]"
      />
    </header>
  );
}
