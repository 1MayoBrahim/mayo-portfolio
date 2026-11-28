"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { useTranslations } from "next-intl";
import { CoordLabel } from "@/components/ui/CoordLabel";

export function SectionTransition() {
  const t = useTranslations("sectionTransition");
  const nextIndex = "02";
  const nextLabel = t("workNextLabel");
  const nextSub = t("workNextSub");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "100%", "100%"]);
  const translate = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <div
      ref={ref}
      className="relative z-10 border-y border-[color:var(--color-line)] bg-[color:var(--color-ink)]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-4 px-6 py-24 md:px-10 lg:px-16">
        <div className="col-span-12 flex items-center gap-4 md:col-span-4">
          <CoordLabel index="——" label={t("transitionTag")} tone="muted" />
        </div>
        <div className="col-span-12 md:col-span-8">
          <div className="relative">
            <motion.div
              style={{ width: lineWidth }}
              className="h-px bg-[color:var(--color-signal)]"
            />
            <motion.div
              style={{ y: translate }}
              className="mt-6 flex flex-col gap-2"
            >
              <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                {t("next")}
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl">
                <span className="mono mr-3 text-[color:var(--color-signal)]">{nextIndex}</span>
                {nextLabel}
              </h2>
              {nextSub ? (
                <p className="max-w-xl text-sm text-[color:var(--color-muted)] sm:text-base">
                  {nextSub}
                </p>
              ) : null}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
