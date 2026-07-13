import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects, type DetailPoint } from "@/data/projects";
import { ArrowUpRightIcon } from "@/components/icons";
import { Tag } from "@/components/tag";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.oneLiner,
  };
}

function DetailHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-sm font-medium uppercase tracking-widest text-accent">
      {children}
    </h2>
  );
}

/** Renders a decision/trade-off: bold scannable lead-in + running text. */
function PointItem({ point }: { point: string | DetailPoint }) {
  if (typeof point === "string") {
    return <li className="leading-relaxed">{point}</li>;
  }
  return (
    <li className="leading-relaxed">
      <strong className="font-semibold">{point.title}</strong> {point.body}
    </li>
  );
}

export default async function WorkDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const { detail } = project;

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link
        href="/#work"
        className="font-mono text-sm text-muted transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span> Back to Selected Work
      </Link>

      <article className="mt-10">
        <header>
          <p className="font-mono text-xs text-muted">{project.context}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {project.oneLiner}
          </p>
        </header>

        {detail?.problem && (
          <section className="mt-12" aria-label="Problem">
            <DetailHeading>Problem</DetailHeading>
            <p className="mt-4 leading-relaxed">{detail.problem}</p>
          </section>
        )}

        {detail?.role && (
          <section className="mt-12" aria-label="My role">
            <DetailHeading>My Role</DetailHeading>
            <p className="mt-4 leading-relaxed">{detail.role}</p>
          </section>
        )}

        {detail?.workOn && (
          <section className="mt-12" aria-label="What I work on">
            <DetailHeading>What I Work On</DetailHeading>
            <ul className="mt-4 list-disc space-y-4 pl-5 marker:text-accent">
              {detail.workOn.map((point) => (
                <PointItem key={point.title} point={point} />
              ))}
            </ul>
          </section>
        )}

        {detail?.decisions && (
          <section className="mt-12" aria-label="Architecture and key decisions">
            <DetailHeading>Architecture &amp; Key Decisions</DetailHeading>
            <ul className="mt-4 list-disc space-y-4 pl-5 marker:text-accent">
              {detail.decisions.map((point) => (
                <PointItem
                  key={typeof point === "string" ? point : point.title}
                  point={point}
                />
              ))}
            </ul>
          </section>
        )}

        {detail?.tradeoffs && (
          <section className="mt-12" aria-label="Trade-offs">
            <DetailHeading>Trade-Offs</DetailHeading>
            <ul className="mt-4 list-disc space-y-4 pl-5 marker:text-accent">
              {detail.tradeoffs.map((point) => (
                <PointItem key={point.title} point={point} />
              ))}
            </ul>
          </section>
        )}

        <section className="mt-12" aria-label="Stack">
          <DetailHeading>Stack</DetailHeading>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {(detail?.stack ?? project.stack).map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
          </ul>
          {project.links && (
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                  className="inline-flex items-center gap-1 font-mono text-sm text-accent hover:underline"
                >
                  {link.label}
                  <ArrowUpRightIcon className="size-3.5" />
                </a>
              ))}
            </p>
          )}
          {project.privateNote && (
            <p className="mt-4 font-mono text-sm text-muted">
              {project.privateNote}
            </p>
          )}
          {project.alsoBuilt && (
            <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted">
              {project.alsoBuilt.label}
              {project.alsoBuilt.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in a new tab)`}
                  className="inline-flex items-center gap-0.5 font-mono text-accent hover:underline"
                >
                  {link.label}
                  <ArrowUpRightIcon className="size-3" />
                </a>
              ))}
            </p>
          )}
        </section>
      </article>
    </main>
  );
}
