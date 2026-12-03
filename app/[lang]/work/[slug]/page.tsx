import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, isLang, langs, otherLang } from "@/data";
import type { DetailPoint } from "@/data/types";
import { Header } from "@/components/header";
import { ExternalLink, Flow, Metrics, Shots, StackList, TitleBlock } from "@/components/parts";

type Params = Promise<{ lang: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return langs.flatMap((lang) => getContent(lang).projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const project = getContent(lang).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.oneLiner,
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { en: `/en/work/${slug}`, es: `/es/work/${slug}` },
    },
  };
}

/** One labelled row of the case: label column on the left, content on the right. */
function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-rule pt-6 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
      <h2 className="label pt-1">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Points({ points }: { points: DetailPoint[] }) {
  return (
    <ul className="grid max-w-[72ch] gap-4">
      {points.map((p) => (
        <li key={p.title} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.72em] before:h-[2px] before:w-[9px] before:bg-accent">
          <strong className="font-semibold">{p.title}</strong> {p.body}
        </li>
      ))}
    </ul>
  );
}

export default async function WorkPage({ params }: { params: Params }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const c = getContent(lang);
  const index = c.projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = c.projects[index];
  const { detail } = project;
  const next = c.projects[(index + 1) % c.projects.length];

  return (
    <>
      <Header c={c} altHref={`/${otherLang(lang)}/work/${slug}`} />
      <main className="mx-auto grid w-full max-w-[1120px] gap-10 px-5 pb-24 pt-10 sm:px-8">
        <Link href={`/${lang}#work`} className="font-mono text-sm text-muted transition-colors hover:text-ink">
          <span aria-hidden="true">←</span> {c.ui.backToWork}
        </Link>

        <article className="grid gap-10">
          <header className="grid border border-rule bg-sheet md:grid-cols-[minmax(0,1fr)_260px]">
            <div className="grid min-w-0 content-start gap-4 p-6 sm:p-8">
              <p className="font-mono text-xs text-muted">{project.context}</p>
              <h1 className="font-display text-[clamp(2.3rem,5.5vw,3.8rem)] font-extrabold leading-[1]">
                {project.title}
              </h1>
              <p className="text-[1.1rem] text-muted">{project.kind}</p>
              <p className="max-w-[68ch] text-[1.05rem] leading-relaxed">{project.oneLiner}</p>
              <Metrics metrics={project.metrics} />
            </div>
            <TitleBlock project={project} index={index} total={c.projects.length} ui={c.ui} />
          </header>

          {project.shots && <Shots shots={project.shots} large />}
          {project.flow && <Flow steps={project.flow} label={c.ui.flow} />}

          <Row label={c.ui.problem}>
            <p className="max-w-[72ch] leading-relaxed">{detail.problem}</p>
          </Row>
          <Row label={c.ui.myRole}>
            <p className="max-w-[72ch] leading-relaxed">{detail.role}</p>
          </Row>
          {detail.workOn && (
            <Row label={c.ui.workOn}>
              <Points points={detail.workOn} />
            </Row>
          )}
          {detail.decisions && (
            <Row label={c.ui.decisions}>
              <Points points={detail.decisions} />
            </Row>
          )}
          {detail.tradeoffs && (
            <Row label={c.ui.tradeoffs}>
              <Points points={detail.tradeoffs} />
            </Row>
          )}
          <Row label={c.ui.stack}>
            <div className="grid gap-4">
              <StackList stack={project.stack} label={c.ui.stack} />
              {project.alsoBuilt && (
                <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-sm text-muted">
                  {project.alsoBuilt.label}
                  {project.alsoBuilt.links.map((link) => (
                    <ExternalLink key={link.href} link={link} newTab={c.ui.newTab} />
                  ))}
                </p>
              )}
              {project.privateNote && <p className="font-mono text-sm text-muted">{project.privateNote}</p>}
            </div>
          </Row>
        </article>

        <Link
          href={`/${lang}/work/${next.slug}`}
          className="group grid gap-1 border-t-2 border-ink pt-5"
        >
          <span className="label">→ {String(((index + 1) % c.projects.length) + 1).padStart(2, "0")}</span>
          <span className="font-display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight group-hover:text-accent-ink">
            {next.title}
          </span>
        </Link>
      </main>
    </>
  );
}
