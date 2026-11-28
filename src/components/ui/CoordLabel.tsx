import { cn } from "@/lib/utils";

type Props = {
  index?: string;
  label: string;
  className?: string;
  tone?: "default" | "signal" | "muted";
};

export function CoordLabel({ index, label, className, tone = "default" }: Props) {
  return (
    <span
      className={cn(
        "mono inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em]",
        tone === "signal" && "text-[color:var(--color-signal)]",
        tone === "muted" && "text-[color:var(--color-muted)]",
        tone === "default" && "text-[color:var(--color-text)]",
        className,
      )}
    >
      {index ? (
        <>
          <span className="text-[color:var(--color-muted)]">{index}</span>
          <span aria-hidden className="h-px w-4 bg-[color:var(--color-line-strong)]" />
        </>
      ) : null}
      <span>{label}</span>
    </span>
  );
}
