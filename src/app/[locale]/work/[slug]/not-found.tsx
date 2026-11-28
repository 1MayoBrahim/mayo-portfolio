import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("caseStudy");
  const tCommon = useTranslations("common");
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[1440px] flex-col justify-center gap-6 px-6 md:px-10 lg:px-16">
      <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
        {t("notFoundLabel")}
      </span>
      <h1 className="font-[family-name:var(--font-display)] text-4xl font-medium tracking-tight sm:text-5xl md:text-6xl">
        {t("notFoundHeadline")}
      </h1>
      <p className="max-w-xl text-base text-[color:var(--color-muted)] sm:text-lg">
        {t("notFoundBody")}
      </p>
      <Link
        href="/#work"
        className="mono inline-flex w-fit items-center gap-2 border border-[color:var(--color-signal)] px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-signal)] transition-colors hover:bg-[color:var(--color-signal)] hover:text-[color:var(--color-ink)]"
      >
        <ArrowLeft size={14} strokeWidth={1.5} />
        {tCommon("backToWork")}
      </Link>
    </div>
  );
}
