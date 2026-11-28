import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost";

type Props = ComponentPropsWithoutRef<"a"> & {
  variant?: Variant;
  children: ReactNode;
  withArrow?: boolean;
};

export function Button({
  variant = "primary",
  children,
  withArrow = true,
  className,
  ...rest
}: Props) {
  return (
    <a
      {...rest}
      className={cn(
        "group inline-flex h-11 items-center gap-2 px-5 text-sm uppercase tracking-[0.18em]",
        "transition-[background,color,border-color,transform] duration-200 ease-out",
        "border focus-visible:ring-0",
        variant === "primary" &&
          "border-[color:var(--color-signal)] bg-[color:var(--color-signal)] text-[color:var(--color-ink)] hover:bg-transparent hover:text-[color:var(--color-signal)]",
        variant === "ghost" &&
          "border-[color:var(--color-line-strong)] bg-transparent text-[color:var(--color-text)] hover:border-[color:var(--color-text)]",
        className,
      )}
    >
      <span className="mono">{children}</span>
      {withArrow ? (
        <ArrowUpRight
          size={16}
          strokeWidth={1.75}
          className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      ) : null}
    </a>
  );
}
