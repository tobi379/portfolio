import Link from "next/link";
import { featuredProjects, type Project } from "@/data/projects";
import { ArrowUpRightIcon } from "@/components/icons";
import { Section } from "@/components/section";
import { Tag } from "@/components/tag";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-xl border border-edge bg-surface p-6 sm:p-8">
      <p className="font-mono text-xs text-muted">{project.context}</p>

      <h3 className="mt-2 text-xl font-semibold tracking-tight sm:text-2xl">
        <Link
          href={`/work/${project.slug}`}
          className="transition-colors hover:text-accent"
        >
          {project.title}
        </Link>
      </h3>

      <p className="mt-3 leading-relaxed">{project.oneLiner}</p>

      <ul className="mt-4 list-disc space-y-1.5 pl-5 leading-relaxed marker:text-accent">
        {project.cardBullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>

      <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
        {project.stack.map((tech) => (
          <li key={tech}>
            <Tag>{tech}</Tag>
          </li>
        ))}
      </ul>

      {project.links && (
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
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
        <p className="mt-5 font-mono text-sm text-muted">{project.privateNote}</p>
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

      <p className="mt-6">
        <Link
          href={`/work/${project.slug}`}
          aria-label={`Read more about ${project.title}`}
          className="font-medium text-accent hover:underline"
        >
          Read more <span aria-hidden="true">→</span>
        </Link>
      </p>
    </article>
  );
}

export function FeaturedProjects() {
  return (
    <Section
      id="work"
      title="Selected Work"
      intro="Four production systems, told as cases: the problem, the technical decisions, and what each one taught me."
    >
      <div className="space-y-8">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
