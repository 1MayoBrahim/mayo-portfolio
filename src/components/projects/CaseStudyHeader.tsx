import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/types/project";
import { StatusChip } from "./StatusChip";

export function CaseStudyHeader({ project }: { project: Project }) {
  const t = useTranslations("caseStudy");
  const tCommon = useTranslations("common");
  return (
    <header className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-14 lg:pt-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <nav aria-label={t("breadcrumbAria")}>
          <ol className="flex items-center gap-2 text-xs">
            <li>
              <Link
                href="/#work"
                className="mono inline-flex items-center gap-2 uppercase tracking-[0.22em] text-[color:var(--color-muted)] transition-colors hover:text-[color:var(--color-signal)]"
              >
                <ArrowLeft size={14} strokeWidth={1.5} aria-hidden />
                {tCommon("backToWork")}
              </Link>
            </li>
            <li aria-hidden className="mono text-[color:var(--color-line-strong)]">
              /
            </li>
            <li
              aria-current="page"
              className="mono inline-flex items-center gap-2 uppercase tracking-[0.22em] text-[color:var(--color-text)]"
            >
              <span className="text-[color:var(--color-muted)]">{project.index}</span>
              <span>{project.name}</span>
            </li>
          </ol>
        </nav>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <StatusChip status={project.status} />
          <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {project.period}
          </span>
          <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            · {project.role}
          </span>
        </div>

        <h1 className="mt-6 max-w-5xl font-[family-name:var(--font-display)] text-[clamp(2.5rem,6.5vw,5rem)] font-medium leading-[0.98] tracking-[-0.02em]">
          {project.name}
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-muted)] sm:text-xl">
          {project.tagline}
        </p>

        {project.url ? (
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mono inline-flex h-11 items-center gap-2 border border-[color:var(--color-signal)] bg-[color:var(--color-signal)] px-5 text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-ink)] transition-colors hover:bg-transparent hover:text-[color:var(--color-signal)]"
            >
              {tCommon("visitLive")}
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
            <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
              {project.url.replace(/^https?:\/\//, "")}
            </span>
          </div>
        ) : null}
      </div>

      <div className="mx-auto mt-16 max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="tick-rule" aria-hidden />
      </div>
    </header>
  );
}
