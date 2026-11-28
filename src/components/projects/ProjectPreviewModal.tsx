"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/types/project";
import { StatusChip } from "./StatusChip";
import { ProjectSignature } from "./ProjectSignature";

type Props = { project: Project | null; onClose: () => void };

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectPreviewModal({ project, onClose }: Props) {
  const t = useTranslations("common");
  const tPreview = useTranslations("preview");
  const tCaseStudy = useTranslations("caseStudy");
  const tVerified = useTranslations("verifiedBy");
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((el) => !el.hasAttribute("aria-hidden"));
      if (focusables.length === 0) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeBtn = panelRef.current?.querySelector<HTMLButtonElement>("[data-modal-close]");
    closeBtn?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      triggerRef.current?.focus?.();
    };
  }, [project, onClose]);

  if (typeof window === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-title"
          className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div
            role="presentation"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-[color:var(--color-ink)]/70 backdrop-blur-sm"
          />
          <motion.div
            ref={panelRef}
            initial={{ y: 24, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="crosshair relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-y-auto border border-[color:var(--color-line-strong)] bg-[color:var(--color-ink)]"
          >
            <span className="ch-tl" />
            <span className="ch-br" />
            <div className="flex items-center justify-between border-b border-[color:var(--color-line)] px-6 py-3">
              <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                {tPreview("label")} · {project.index}
              </span>
              <button
                type="button"
                data-modal-close
                aria-label={t("close")}
                onClick={onClose}
                className="mono inline-flex min-h-8 items-center gap-1 border border-[color:var(--color-line-strong)] px-2 py-1 text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)] transition-colors hover:border-[color:var(--color-signal)] hover:text-[color:var(--color-signal)]"
              >
                <X size={12} strokeWidth={1.75} /> ESC
              </button>
            </div>

            <div className="group grid grid-cols-12 gap-0 border-b border-[color:var(--color-line)]">
              <div className="col-span-12 md:col-span-5">
                <ProjectSignature slug={project.slug} className="aspect-[3/2] border-0 border-b md:border-b-0 md:border-r md:border-[color:var(--color-line)]" />
              </div>
              <div className="col-span-12 flex flex-col gap-4 p-6 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusChip status={project.status} />
                  <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                    {project.period}
                  </span>
                </div>
                <h3
                  id="preview-title"
                  className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight sm:text-4xl"
                >
                  {project.name}
                </h3>
                <p className="text-sm text-[color:var(--color-muted)] sm:text-base">{project.tagline}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.highlightStack.map((t) => (
                    <span
                      key={t}
                      className="mono border border-[color:var(--color-line-strong)] px-2 py-0.5 text-[10px] uppercase tracking-[0.18em]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 px-6 py-6">
              <p className="text-base leading-relaxed text-[color:var(--color-text)]">
                {project.summary}
              </p>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[color:var(--color-line)] pt-4 text-xs md:grid-cols-4">
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">{tCaseStudy("role")}</dt>
                  <dd className="mt-1">{project.role}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">{tCaseStudy("period")}</dt>
                  <dd className="mt-1">{project.period}</dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">{tCaseStudy("sectors")}</dt>
                  <dd className="mt-1 truncate">
                    {project.sectors[0]}
                    {project.sectors.length > 1 ? ` +${project.sectors.length - 1}` : ""}
                  </dd>
                </div>
                <div>
                  <dt className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">{tCaseStudy("specSheet")}</dt>
                  <dd className="mt-1">{tVerified(project.verifiedBy)}</dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[color:var(--color-line)] px-6 py-4">
              <Link
                href={`/work/${project.slug}`}
                className="mono inline-flex h-10 items-center gap-2 border border-[color:var(--color-signal)] bg-[color:var(--color-signal)] px-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-ink)] transition-colors hover:bg-transparent hover:text-[color:var(--color-signal)]"
              >
                {t("fullCaseStudy")}
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </Link>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mono inline-flex h-10 items-center gap-2 border border-[color:var(--color-line-strong)] px-4 text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-text)] transition-colors hover:border-[color:var(--color-signal)] hover:text-[color:var(--color-signal)]"
                >
                  {t("visitLive")}
                  <ArrowUpRight size={14} strokeWidth={1.75} />
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
