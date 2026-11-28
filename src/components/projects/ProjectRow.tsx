"use client";

import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Eye } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/types/project";
import { StatusChip } from "./StatusChip";
import { ProjectSignature } from "./ProjectSignature";

type Props = {
  project: Project;
  order: number;
  onPreview: (project: Project) => void;
};

export function ProjectRow({ project, order, onPreview }: Props) {
  const t = useTranslations("work");
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: Math.min(order * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group relative border-t border-[color:var(--color-line)] py-8 transition-colors duration-200 hover:bg-[color:var(--color-vellum)]/40 focus-within:bg-[color:var(--color-vellum)]/40"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-[color:var(--color-signal)] transition-[width] duration-500 ease-out group-hover:w-full group-focus-within:w-full"
      />

      <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-4 px-6 md:px-10 lg:px-16">
        <div className="col-span-2 md:col-span-1">
          <span
            aria-hidden
            className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)] group-hover:text-[color:var(--color-signal)] group-focus-within:text-[color:var(--color-signal)]"
          >
            {project.index}
          </span>
        </div>

        <div className="col-span-10 md:col-span-2">
          <ProjectSignature slug={project.slug} />
        </div>

        <div className="col-span-12 flex flex-col gap-2 md:col-span-6">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium leading-tight tracking-tight sm:text-3xl md:text-4xl">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors after:absolute after:inset-0 after:content-[''] hover:text-[color:var(--color-signal)] focus-visible:text-[color:var(--color-signal)] focus-visible:outline-none"
            >
              {project.name}
            </Link>
          </h3>
          <p className="max-w-xl text-sm text-[color:var(--color-muted)] sm:text-base">
            {project.tagline}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusChip status={project.status} />
            <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
              · {project.role}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.highlightStack.map((t) => (
              <span
                key={t}
                className="mono border border-[color:var(--color-line)] px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[color:var(--color-muted)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="col-span-12 flex flex-col items-start gap-3 md:col-span-3 md:items-end">
          <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {project.period}
          </span>
          <span className="text-xs text-[color:var(--color-muted)] md:text-right">
            {project.sectors.slice(0, 3).join(" · ")}
            {project.sectors.length > 3 ? " · …" : ""}
          </span>
          <div className="relative z-10 mt-1 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPreview(project)}
              aria-label={t("previewAria", { name: project.name })}
              className="mono inline-flex min-h-8 items-center gap-1.5 border border-[color:var(--color-line-strong)] px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)] transition-colors hover:border-[color:var(--color-signal)] hover:text-[color:var(--color-signal)] focus-visible:border-[color:var(--color-signal)] focus-visible:text-[color:var(--color-signal)]"
            >
              <Eye size={12} strokeWidth={1.75} /> Preview
            </button>
            <ArrowUpRight
              aria-hidden
              size={20}
              strokeWidth={1.5}
              className="text-[color:var(--color-muted)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[color:var(--color-signal)] group-focus-within:text-[color:var(--color-signal)]"
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
