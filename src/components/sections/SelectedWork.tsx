"use client";

import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/types/project";
import { ProjectRow } from "@/components/projects/ProjectRow";
import { ProjectPreviewModal } from "@/components/projects/ProjectPreviewModal";
import { CoordLabel } from "@/components/ui/CoordLabel";

type Filter = "all" | ProjectCategory;

const FILTER_IDS: readonly Filter[] = ["all", "product", "public-sector", "client", "experiment"];

const COUNTS: ReadonlyMap<Filter, number> = (() => {
  const map = new Map<Filter, number>([["all", projects.length]]);
  for (const p of projects) {
    map.set(p.category, (map.get(p.category) ?? 0) + 1);
  }
  return map;
})();

export function SelectedWork() {
  const t = useTranslations("work");
  const [filter, setFilter] = useState<Filter>("all");
  const [preview, setPreview] = useState<Project | null>(null);

  const closePreview = useCallback(() => setPreview(null), []);

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative overflow-hidden py-24 lg:py-32"
    >
      {/* Section opener */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-col gap-4 border-b border-[color:var(--color-line)] pb-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-3">
            <CoordLabel index="02" label={t("annotationLabel")} tone="muted" />
            <h2
              id="work-title"
              className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl"
            >
              {t("headlinePre")} <span className="text-[color:var(--color-muted)]">{t("headlineAccent")}</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[color:var(--color-muted)]">{t("intro")}</p>
        </div>

        {/* Filter tabs */}
        <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label={t("filterAria")}
            className="flex flex-wrap items-center gap-1 border border-[color:var(--color-line)] p-1"
          >
            {FILTER_IDS.map((id) => {
              const active = id === filter;
              const count = COUNTS.get(id) ?? 0;
              const disabled = id !== "all" && count === 0;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  aria-disabled={disabled || undefined}
                  disabled={disabled}
                  onClick={() => !disabled && setFilter(id)}
                  className={
                    "mono relative inline-flex min-h-8 items-center gap-2 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] transition-colors " +
                    (active
                      ? "bg-[color:var(--color-signal)] text-[color:var(--color-ink)]"
                      : disabled
                        ? "cursor-not-allowed text-[color:var(--color-line-strong)]"
                        : "text-[color:var(--color-muted)] hover:text-[color:var(--color-text)]")
                  }
                >
                  <span>{t(`filters.${id}`)}</span>
                  <span className="opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          <span
            role="status"
            aria-live="polite"
            className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]"
          >
            {t("showingOf", { visible: visible.length, total: projects.length })}
          </span>
        </div>
      </div>

      {/* Rows */}
      <div className="mt-10">
        <AnimatePresence mode="popLayout">
          {visible.length > 0 ? (
            visible.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <ProjectRow project={project} order={i} onPreview={setPreview} />
              </motion.div>
            ))
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mx-auto max-w-[1440px] border-t border-[color:var(--color-line)] px-6 py-16 text-sm text-[color:var(--color-muted)] md:px-10 lg:px-16"
            >
              {t("emptyCategory")}
            </motion.div>
          )}
        </AnimatePresence>
        <div className="border-t border-[color:var(--color-line)]" aria-hidden />
      </div>

      <div className="mx-auto mt-10 flex max-w-[1440px] flex-col gap-2 px-6 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
          — {t("terminalLabel", {
            visible: visible.length.toString().padStart(2, "0"),
            total: projects.length.toString().padStart(2, "0"),
          })}
        </span>
        <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
          {t("dataCaption")}
        </span>
      </div>

      <ProjectPreviewModal project={preview} onClose={closePreview} />
    </section>
  );
}
