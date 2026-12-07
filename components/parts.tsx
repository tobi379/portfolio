import Image from "next/image";
import type { Content, Project, ProjectLink, Shot } from "@/data/types";
import { ArrowUpRightIcon } from "@/components/icons";

/** Small mono chip used for stack items. */
export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-[3px] bg-chip px-2 py-0.5 font-mono text-xs text-ink">
      {children}
    </span>
  );
}

export function StackList({ stack, label }: { stack: string[]; label: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {stack.map((tech) => (
        <li key={tech}>
          <Tag>{tech}</Tag>
        </li>
      ))}
    </ul>
  );
}

export function ExternalLink({
  link,
  newTab,
  className = "",
}: {
  link: ProjectLink;
  newTab: string;
  className?: string;
}) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${link.label} (${newTab})`}
      className={`inline-flex items-center gap-1 font-mono text-accent-ink underline-offset-4 hover:underline ${className}`}
    >
      {link.label}
      <ArrowUpRightIcon className="size-3.5" />
    </a>
  );
}

/**
 * Screenshots in a phone or browser frame; phones scroll sideways when narrow.
 * The home page (not `large`) shows only the first desktop shot when there is
 * one, so each sheet stays short; the case page shows them all.
 */
export function Shots({ shots, large = false }: { shots: Shot[]; large?: boolean }) {
  const allBrowsers = shots.filter((s) => s.frame === "browser");
  const browsers = large ? allBrowsers : allBrowsers.slice(0, 1);
  const phones = large || browsers.length === 0 ? shots.filter((s) => s.frame === "phone") : [];
  return (
    <div className="grid min-w-0 gap-4">
      {browsers.map((shot) => (
        <figure
          key={shot.src}
          className={`overflow-hidden rounded-md border border-rule bg-chip ${large ? "" : "max-w-[620px]"}`}
        >
          <div className="flex gap-1.5 border-b border-rule px-3 py-2" aria-hidden="true">
            <span className="size-2 rounded-full bg-rule" />
            <span className="size-2 rounded-full bg-rule" />
            <span className="size-2 rounded-full bg-rule" />
          </div>
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes={large ? "(min-width: 1120px) 1040px, 100vw" : "(min-width: 1120px) 760px, 100vw"}
            className="block h-auto w-full"
          />
        </figure>
      ))}
      {phones.length > 0 && (
        <div className="flex gap-4 overflow-x-auto pb-1">
          {phones.map((shot) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={large ? "260px" : "190px"}
              className={`h-auto flex-none rounded-[20px] border border-rule bg-chip ${large ? "w-[230px] sm:w-[260px]" : "w-[160px] sm:w-[190px]"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/** Data-flow chips for internal systems without public screenshots. */
export function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <div className="grid gap-2">
      <p className="label">{label}</p>
      <ol className="flex flex-wrap items-center gap-2">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="border-[1.5px] border-ink bg-sheet px-3 py-1.5 text-sm font-semibold">
              {step}
            </span>
            {i < steps.length - 1 && (
              <span aria-hidden="true" className="font-bold text-accent">
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Metrics({ metrics }: { metrics: Project["metrics"] }) {
  return (
    <dl className="grid grid-cols-2 border-l border-t border-rule sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
      {metrics.map((m) => (
        // Label first in the DOM for screen readers, value shown on top.
        <div key={m.label} className="flex flex-col-reverse justify-end gap-0.5 border-b border-r border-rule px-3.5 py-3">
          <dt className="text-[0.8rem] leading-snug text-muted">{m.label}</dt>
          <dd className="font-display tabular text-[1.65rem] font-bold leading-tight">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The drawing-set title block: sheet number, role, period, status, links.
 * Right-hand column on wide screens, two-up grid below the sheet on narrow.
 */
export function TitleBlock({
  project,
  index,
  total,
  ui,
}: {
  project: Project;
  index: number;
  total: number;
  ui: Content["ui"];
}) {
  const pad = (n: number) => String(n).padStart(2, "0");
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: ui.role, value: project.role },
    { label: ui.period, value: <span className="font-mono text-[0.85rem]">{project.period}</span> },
    {
      label: ui.status,
      value: (
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`size-2 flex-none rounded-full ${project.status.live ? "bg-live" : "bg-beta"}`}
          />
          {project.status.label}
        </span>
      ),
    },
  ];
  if (project.links?.length) {
    rows.push({
      label: ui.links,
      value: (
        <span className="flex flex-wrap gap-x-4 gap-y-1">
          {project.links.map((link) => (
            <ExternalLink key={link.href} link={link} newTab={ui.newTab} className="text-[0.85rem]" />
          ))}
        </span>
      ),
    });
  } else if (project.privateNote) {
    rows.push({ label: ui.links, value: <span className="text-muted">{project.privateNote}</span> });
  }

  return (
    <aside className="grid content-start border-t border-rule max-md:grid-cols-2 md:border-l md:border-t-0">
      <div className="grid gap-1 bg-ink px-4 py-3.5 text-sheet max-md:col-span-2">
        <span className="label !text-sheet/70">{ui.sheet}</span>
        <span className="font-display tabular text-[2.5rem] font-extrabold leading-none">
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>
      {rows.map((row, i) => (
        <div
          key={row.label}
          className={`grid content-start gap-1 border-b border-rule px-4 py-3.5 text-[0.92rem] leading-snug ${i % 2 === 0 ? "max-md:border-r" : ""}`}
        >
          <span className="label">{row.label}</span>
          {row.value}
        </div>
      ))}
    </aside>
  );
}

/** Problem → solution → result, the way each case is pitched. */
export function Brief({ project, ui }: { project: Project; ui: Content["ui"] }) {
  const rows = [
    { label: ui.problem, text: project.brief.problem },
    { label: ui.solution, text: project.oneLiner },
    { label: ui.result, text: project.brief.result },
  ];
  return (
    <dl className="grid max-w-[74ch] gap-4">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-5">
          <dt className="label pt-[0.2rem]">{row.label}</dt>
          <dd className="leading-relaxed">{row.text}</dd>
        </div>
      ))}
    </dl>
  );
}
