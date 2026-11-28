import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

type Props = {
  index: string;
  label: string;
  body: string | undefined;
  bullets?: readonly string[];
  fallback?: ReactNode;
};

export function NarrativeBlock({ index, label, body, bullets, fallback }: Props) {
  const empty = !body && (!bullets || bullets.length === 0);
  const slugId = `block-${index}-${label.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <section
      aria-labelledby={slugId}
      className="grid grid-cols-12 gap-6 border-t border-[color:var(--color-line)] py-10 md:py-14"
    >
      <div className="col-span-12 flex items-start gap-3 md:col-span-3">
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-signal)]">
          {index}
        </span>
        <h3
          id={slugId}
          className="font-[family-name:var(--font-display)] text-xl font-medium tracking-tight sm:text-2xl"
        >
          {label}
        </h3>
      </div>

      <div className="col-span-12 md:col-span-9">
        {empty ? (
          fallback ?? <PlaceholderBlock what={`${label.toLowerCase()} narrative`} />
        ) : (
          <div className="flex flex-col gap-4 text-base leading-relaxed text-[color:var(--color-text)] sm:text-lg">
            {body ? <p>{body}</p> : null}
            {bullets && bullets.length > 0 ? (
              <ul className="flex flex-col gap-3 border-l border-[color:var(--color-line-strong)] pl-5">
                {bullets.map((b, i) => (
                  <li key={i} className="relative text-base text-[color:var(--color-text)]">
                    <span
                      aria-hidden
                      className="mono absolute -left-5 top-1.5 h-1 w-1 translate-x-[-50%] rounded-full bg-[color:var(--color-signal)]"
                    />
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    </section>
  );
}

export function PlaceholderBlock({ what }: { what: string }) {
  const t = useTranslations("caseStudy.placeholder");
  return (
    <div
      role="note"
      className="crosshair relative border border-dashed border-[color:var(--color-line-strong)] bg-[color:var(--color-vellum)]/40 p-5"
    >
      <span className="ch-tl" />
      <span className="ch-br" />
      <div className="mb-2 flex items-center gap-2">
        <span
          aria-hidden
          className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--color-data)]"
        />
        <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-data)]">
          {t("label")}
        </span>
      </div>
      <p className="text-sm text-[color:var(--color-text)]">{t("body", { what })}</p>
    </div>
  );
}
