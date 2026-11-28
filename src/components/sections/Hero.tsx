"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { profile } from "@/data/profile";
import { contactHref } from "@/data/nav";
import { Button } from "@/components/ui/Button";
import { CoordLabel } from "@/components/ui/CoordLabel";
import { TickerChips } from "@/components/ui/TickerChips";
import { SystemTopology } from "@/components/visualizations/SystemTopology";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const t = useTranslations("hero");
  return (
    <section
      aria-labelledby="hero-headline"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="flex items-center justify-between border-b border-[color:var(--color-line)] pb-4"
        >
          <CoordLabel index="01" label={t("annotationLabel")} tone="muted" />
          <span className="mono hidden text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)] sm:inline-flex">
            {profile.location} · {profile.coordinates}
          </span>
          <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {t("buildLabel")}
          </span>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-12 grid max-w-[1440px] grid-cols-12 gap-6 px-6 md:mt-16 md:px-10 lg:mt-20 lg:px-16">
        <div className="col-span-12 flex flex-col gap-10 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
            className="flex items-center gap-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--color-signal)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--color-signal)]" />
            </span>
            <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
              {t("availability")}
            </span>
          </motion.div>

          <div className="flex flex-col gap-6">
            <h1
              id="hero-headline"
              className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.96] tracking-[-0.02em]"
            >
              <motion.span
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.15 }}
                className="block"
              >
                {t("headlineLine1")}
              </motion.span>
              <motion.span
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.25 }}
                className="block"
              >
                {t("headlineLine2")}
              </motion.span>
              <motion.span
                initial={{ y: 14 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.35 }}
                className="block text-[color:var(--color-muted)]"
              >
                <span className="italic text-[color:var(--color-signal)]">{t("headlineAccent1")} </span>
                {t("headlineMid")}
                <br />
                <span className="italic text-[color:var(--color-signal)]">{t("headlineAccent2")} </span>
                <span className="italic text-[color:var(--color-signal)]">{t("headlineAccent3")}</span>
              </motion.span>
            </h1>

            <motion.p
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.5 }}
              className="max-w-xl text-base leading-relaxed text-[color:var(--color-muted)] sm:text-lg"
            >
              <span className="text-[color:var(--color-text)]">{profile.name}</span> — {t("bio")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.6 }}
              className="flex items-center gap-3 text-sm text-[color:var(--color-muted)]"
            >
              <span className="mono text-[11px] uppercase tracking-[0.22em]">{t("currently")}</span>
              <TickerChips items={profile.disciplines} />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.7 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button href="#work" variant="primary">
              {t("seeWork")}
            </Button>
            <Button href={contactHref} variant="ghost">
              {t("startProject")}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.8 }}
            className="mt-2 flex flex-wrap gap-x-10 gap-y-3 border-t border-[color:var(--color-line)] pt-6 text-xs"
          >
            <div className="flex flex-col gap-1">
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                {t("stackLabel")}
              </span>
              <span>{t("stackValue")}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                {t("infraLabel")}
              </span>
              <span>{t("infraValue")}</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                {t("leverageLabel")}
              </span>
              <span>{t("leverageValue")}</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
          className="col-span-12 lg:col-span-5"
        >
          <SystemTopology />
        </motion.div>
      </div>

      <div className="mx-auto mt-16 max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="tick-rule" aria-hidden />
      </div>
    </section>
  );
}
