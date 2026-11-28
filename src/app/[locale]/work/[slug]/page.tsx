import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getProject, projectSlugs, projects } from "@/data/projects";
import { CaseStudyHeader } from "@/components/projects/CaseStudyHeader";
import { SpecSheet } from "@/components/projects/SpecSheet";
import { NarrativeBlock } from "@/components/projects/NarrativeBlock";
import { profile } from "@/data/profile";
import { routing } from "@/i18n/routing";

type Params = Promise<{ locale: string; slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projectSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  const path = `/${locale}/work/${slug}`;
  const title = `${project.name} — ${profile.name}`;
  return {
    title: project.name,
    description: project.tagline,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `/${l}/work/${slug}`]),
      ),
    },
    openGraph: {
      type: "article",
      url: path,
      siteName: profile.name,
      title,
      description: project.tagline,
      locale: locale === "fr" ? "fr_CA" : "en_CA",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.tagline,
    },
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();

  const t = await getTranslations("caseStudy");
  const otherProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <article>
      <CaseStudyHeader project={project} />

      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">
        <div className="grid grid-cols-12 gap-8 pt-10">
          <div className="col-span-12 lg:col-span-8">
            <p className="font-[family-name:var(--font-display)] text-xl leading-snug tracking-tight text-[color:var(--color-text)] sm:text-2xl md:text-3xl">
              {project.summary}
            </p>
          </div>
          <div className="col-span-12 lg:col-span-4">
            <SpecSheet project={project} />
          </div>
        </div>

        <div className="mt-16">
          <NarrativeBlock index="01" label={t("narrative.context")} body={project.context} />
          <NarrativeBlock index="02" label={t("narrative.problem")} body={project.problem} />
          <NarrativeBlock
            index="03"
            label={t("narrative.architecture")}
            body={project.architecture}
          />
          <NarrativeBlock
            index="04"
            label={t("narrative.decisions")}
            body={undefined}
            bullets={project.decisions}
          />
          <NarrativeBlock
            index="05"
            label={t("narrative.challenges")}
            body={project.challenges}
          />
          <NarrativeBlock index="06" label={t("narrative.outcome")} body={project.outcome} />
          <NarrativeBlock index="07" label={t("narrative.next")} body={project.next} />
        </div>

        {otherProjects.length > 0 ? (
          <nav
            aria-label={t("related")}
            className="mt-24 border-t border-[color:var(--color-line)] pt-10"
          >
            <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
              {t("related")}
            </span>
            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {otherProjects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="crosshair group relative flex flex-col gap-2 border border-[color:var(--color-line)] p-5 transition-colors hover:border-[color:var(--color-signal)]"
                  >
                    <span className="ch-tl" />
                    <span className="ch-br" />
                    <span className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                      {p.index} · {p.period}
                    </span>
                    <span className="text-lg transition-colors group-hover:text-[color:var(--color-signal)]">
                      {p.name}
                    </span>
                    <span className="text-xs text-[color:var(--color-muted)]">{p.tagline}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>

      <div className="mx-auto mt-20 max-w-[1440px] px-6 pb-20 md:px-10 lg:px-16">
        <div className="tick-rule" aria-hidden />
      </div>
    </article>
  );
}
