import { useTranslations } from "next-intl";
import { profile } from "@/data/profile";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer className="relative z-10 border-t border-[color:var(--color-line)] bg-[color:var(--color-ink)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between md:px-10 lg:px-16">
        <div className="flex flex-col gap-1">
          <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {t("builtBy")}
          </span>
          <span className="text-lg">{profile.name}</span>
          <span className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {profile.location} · {profile.coordinates}
          </span>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-[color:var(--color-muted)]">
          <a href={`mailto:${profile.contact.email}`} className="transition-colors hover:text-[color:var(--color-text)]">
            {profile.contact.email}
          </a>
          <a href={profile.contact.github} className="transition-colors hover:text-[color:var(--color-text)]" rel="noreferrer noopener" target="_blank">
            GitHub
          </a>
          <a href={profile.contact.linkedin} className="transition-colors hover:text-[color:var(--color-text)]" rel="noreferrer noopener" target="_blank">
            LinkedIn
          </a>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 pb-6 text-[11px] text-[color:var(--color-muted)] md:px-10 lg:px-16">
        <span className="mono uppercase tracking-[0.22em]">© {new Date().getFullYear()} · {t("allRights")}</span>
        <span className="mono uppercase tracking-[0.22em]">{t("versionTag")}</span>
      </div>
    </footer>
  );
}
