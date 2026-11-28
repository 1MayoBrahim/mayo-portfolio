import { useTranslations } from "next-intl";
import type { ProjectStatus } from "@/types/project";
import { cn } from "@/lib/utils";

const TONE: Record<ProjectStatus, string> = {
  production: "text-[color:var(--color-signal)] border-[color:var(--color-signal)]",
  "in-development": "text-[color:var(--color-data)] border-[color:var(--color-data)]",
  concept: "text-[color:var(--color-muted)] border-[color:var(--color-line-strong)]",
  ongoing: "text-[color:var(--color-signal)] border-[color:var(--color-signal)]",
  archived: "text-[color:var(--color-muted)] border-[color:var(--color-line)]",
};

const PULSES: ProjectStatus[] = ["production", "ongoing", "in-development"];

export function StatusChip({ status, className }: { status: ProjectStatus; className?: string }) {
  const t = useTranslations("status");
  const pulses = PULSES.includes(status);
  return (
    <span
      className={cn(
        "mono inline-flex items-center gap-2 border px-2 py-0.5 text-[10px] uppercase tracking-[0.22em]",
        TONE[status],
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "production" || status === "ongoing" ? "bg-[color:var(--color-signal)]" : "",
          status === "in-development" ? "bg-[color:var(--color-data)]" : "",
          status === "concept" || status === "archived" ? "bg-[color:var(--color-muted)]" : "",
          pulses ? "animate-pulse" : "",
        )}
      />
      {t(status)}
    </span>
  );
}
