import { useTranslations } from "next-intl";
import type { Project, ProjectStack } from "@/types/project";

type Row = { label: string; items: readonly string[] };

const PLACEHOLDER_PATTERNS = [/^to confirm$/i, /^tbd(\s|$|—)/i, /\bplease confirm\b/i];

function isPlaceholder(value: string): boolean {
  return PLACEHOLDER_PATTERNS.some((re) => re.test(value.trim()));
}

function stripPlaceholders(items: readonly string[]): string[] {
  return items.filter((v) => !isPlaceholder(v));
}

function publicOrDash(value: string): string {
  return isPlaceholder(value) ? "—" : value;
}

const STACK_ORDER: (keyof ProjectStack)[] = [
  "frontend",
  "backend",
  "data",
  "cloud",
  "ai",
  "cms",
  "other",
];

export function SpecSheet({ project }: { project: Project }) {
  const t = useTranslations("caseStudy");
  const tVerified = useTranslations("verifiedBy");

  const stackRows: Row[] = STACK_ORDER.map((key) => ({
    label: t(`stackRows.${key}`),
    items: stripPlaceholders(project.stack[key] ?? []),
  })).filter((r) => r.items.length > 0);

  const topRows: Row[] = [
    { label: t("role"), items: [publicOrDash(project.role)] },
    { label: t("period"), items: [publicOrDash(project.period)] },
    { label: t("sectors"), items: [...project.sectors] },
    { label: t("disciplines"), items: [...project.disciplines] },
  ];

  return (
    <aside
      aria-label="Technical spec sheet"
      className="crosshair relative bg-[color:var(--color-vellum)]/50 p-6"
    >
      <span className="ch-tl" />
      <span className="ch-br" />
      <div className="mb-4 flex items-center justify-between">
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
          {t("specSheet")} · R-{project.index}
        </span>
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
          {tVerified(project.verifiedBy)}
        </span>
      </div>

      <dl className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-0 divide-y divide-[color:var(--color-line)]">
        {topRows.map((row, i) => (
          <div key={row.label} className="col-span-2 grid grid-cols-subgrid py-3">
            <dt className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
              {row.label}
            </dt>
            <dd className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {row.items.map((item) => (
                <span key={`${row.label}-${i}-${item}`}>{item}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      {stackRows.length > 0 ? (
        <div className="mt-6 border-t border-[color:var(--color-line)] pt-4">
          <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {t("stackHeading")}
          </span>
          <dl className="mt-3 grid grid-cols-[7rem_1fr] gap-x-4 gap-y-0 divide-y divide-[color:var(--color-line)]">
            {stackRows.map((row) => (
              <div key={row.label} className="col-span-2 grid grid-cols-subgrid py-3">
                <dt className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                  {row.label}
                </dt>
                <dd className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
                  {row.items.map((item) => (
                    <span
                      key={item}
                      className="mono border border-[color:var(--color-line-strong)] px-2 py-0.5 text-[11px] uppercase tracking-[0.18em]"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}
    </aside>
  );
}
