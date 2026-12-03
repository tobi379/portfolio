import Link from "next/link";
import { getContent, isLang, otherLang } from "@/data";
import { site } from "@/data/site";
import type { Content, Project } from "@/data/types";
import { Header } from "@/components/header";
import { ArrowUpRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { Flow, Metrics, Shots, StackList, TitleBlock } from "@/components/parts";
import { notFound } from "next/navigation";

type Params = Promise<{ lang: string }>;

const wrap = "mx-auto w-full max-w-[1120px] px-5 sm:px-8";

function SectionHead({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="grid gap-2 border-t-2 border-ink pt-4">
      <h2 id={id} className="font-display text-[clamp(1.9rem,4vw,2.6rem)] font-bold leading-[1.05]">
        {title}
      </h2>
      {intro && <p className="max-w-[64ch] text-muted">{intro}</p>}
    </div>
  );
}

function Hero({ c }: { c: Content }) {
  return (
    <section className={`${wrap} grid gap-8 pb-12 pt-14 sm:pt-20`} aria-labelledby="hero-name">
      <div className="grid gap-5 border-b-2 border-ink pb-10">
        <p className="label">{c.hero.role}</p>
        <h1 id="hero-name" className="font-display text-[clamp(3rem,9vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.01em]">
          {site.name}
        </h1>
        <p className="max-w-[30ch] font-display text-[clamp(1.35rem,2.8vw,2rem)] font-semibold leading-[1.15] text-ink">
          {c.hero.headline}
        </p>
        <p className="max-w-[62ch] text-[1.05rem] leading-relaxed text-muted">{c.hero.lede}</p>
        <dl className="flex flex-wrap gap-x-8 gap-y-2 font-mono text-[0.82rem]">
          {c.hero.meta.map((m) => (
            <div key={m.label} className="flex gap-2">
              <dt className="text-muted">{m.label}:</dt>
              <dd className="font-medium">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(c.ui.ctaSubject)}`}
            className="inline-flex items-center gap-2 bg-accent-ink px-4 py-2.5 text-sm font-semibold text-sheet transition-opacity hover:opacity-90"
          >
            <MailIcon className="size-4" />
            {c.ui.cta}
          </a>
          <a
            href={`/cv-${c.lang}.pdf`}
            download={`Tobias-Pazos-CV-${c.lang.toUpperCase()}.pdf`}
            className="inline-flex items-center gap-2 border border-ink px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-ink hover:text-sheet"
          >
            <DownloadIcon className="size-4" />
            {c.ui.downloadCv}
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2.5 text-muted hover:text-ink">
            <LinkedInIcon className="size-5" />
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2.5 text-muted hover:text-ink">
            <GitHubIcon className="size-5" />
          </a>
        </div>
      </div>
      <dl className="grid grid-cols-2 border border-rule bg-sheet md:grid-cols-4">
        {c.hero.stats.map((s, i) => (
          <div
            key={s.label}
            className={`flex flex-col-reverse justify-end gap-1 border-rule px-5 py-5 ${i > 0 ? "md:border-l" : ""} ${i % 2 === 1 ? "max-md:border-l" : ""} ${i > 1 ? "max-md:border-t" : ""}`}
          >
            <dt className="text-sm leading-snug text-muted">{s.label}</dt>
            <dd className="font-display tabular text-[clamp(2.1rem,4vw,2.8rem)] font-extrabold leading-none text-accent">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Services({ c }: { c: Content }) {
  return (
    <section id="services" className={`${wrap} grid gap-8`} aria-labelledby="services-heading">
      <SectionHead id="services-heading" title={c.services.title} intro={c.services.intro} />
      <ul className="grid grid-cols-1 border-l border-t border-rule bg-sheet sm:grid-cols-2 lg:grid-cols-3">
        {c.services.items.map((item) => (
          <li key={item.title} className="grid content-start gap-2 border-b border-r border-rule p-5 sm:p-6">
            <span aria-hidden="true" className="h-[3px] w-6 bg-accent" />
            <h3 className="font-display text-[1.35rem] font-bold leading-tight">{item.title}</h3>
            <p className="text-[0.95rem] leading-relaxed text-muted">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Process({ c }: { c: Content }) {
  return (
    <section id="process" className={`${wrap} grid gap-8`} aria-labelledby="process-heading">
      <SectionHead id="process-heading" title={c.process.title} intro={c.process.intro} />
      <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {c.process.steps.map((step, i) => (
          <li key={step.title} className="grid content-start gap-2 border-t border-ink pt-3">
            <span className="font-display tabular text-[2.2rem] font-extrabold leading-none text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-semibold">{step.title}</h3>
            <p className="text-[0.95rem] leading-relaxed text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function ProjectSheet({ project, index, c }: { project: Project; index: number; c: Content }) {
  const href = `/${c.lang}/work/${project.slug}`;
  return (
    <article className="grid border border-rule bg-sheet md:grid-cols-[minmax(0,1fr)_260px]">
      <div className="grid min-w-0 content-start gap-6 p-6 sm:p-8">
        <header className="grid gap-2">
          <p className="font-mono text-xs text-muted">{project.context}</p>
          <h3 className="font-display text-[clamp(1.9rem,4.2vw,2.8rem)] font-extrabold leading-[1.02]">
            <Link href={href} className="transition-colors hover:text-accent-ink">
              {project.title}
            </Link>
          </h3>
          <p className="text-[1.05rem] text-muted">{project.kind}</p>
        </header>
        <p className="max-w-[68ch] leading-relaxed">{project.oneLiner}</p>
        <ul className="grid max-w-[70ch] gap-2">
          {project.cardBullets.map((b) => (
            <li key={b} className="relative pl-5 leading-relaxed before:absolute before:left-0 before:top-[0.72em] before:h-[2px] before:w-[9px] before:bg-accent">
              {b}
            </li>
          ))}
        </ul>
        {project.shots && <Shots shots={project.shots} />}
        {project.flow && !project.shots && <Flow steps={project.flow} label={c.ui.flow} />}
        <Metrics metrics={project.metrics} />
        <StackList stack={project.stack} label={c.ui.stack} />
        <p>
          <Link href={href} className="inline-flex items-center gap-1.5 font-semibold text-accent-ink underline-offset-4 hover:underline">
            {c.ui.readCase} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
      <TitleBlock project={project} index={index} total={c.projects.length} ui={c.ui} />
    </article>
  );
}

function OtherWork({ c }: { c: Content }) {
  return (
    <section className={`${wrap} grid gap-8`} aria-labelledby="other-heading">
      <SectionHead id="other-heading" title={c.ui.nav.other} intro={c.ui.otherIntro} />
      <div className="grid gap-8">
        {c.otherWork.map((group) => (
          <div key={group.title} className="grid gap-3">
            <h3 className="label">{group.title}</h3>
            <ul className="grid grid-cols-1 border-l border-t border-rule bg-sheet sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => (
                <li key={item.name} className="border-b border-r border-rule">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.name} (${c.ui.newTab})`}
                      className="group flex h-full items-start justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-chip"
                    >
                      <span>
                        <span className="block font-semibold">{item.name}</span>
                        <span className="block text-sm text-muted">{item.summary}</span>
                      </span>
                      <ArrowUpRightIcon className="mt-1 size-4 flex-none text-muted group-hover:text-accent" />
                    </a>
                  ) : (
                    <div className="flex h-full items-start justify-between gap-3 px-4 py-3.5">
                      <span>
                        <span className="block font-semibold">{item.name}</span>
                        <span className="block text-sm text-muted">{item.summary}</span>
                      </span>
                      {item.note && <span className="flex-none font-mono text-xs text-muted">{item.note}</span>}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills({ c }: { c: Content }) {
  return (
    <section id="skills" className={`${wrap} grid gap-8`} aria-labelledby="skills-heading">
      <SectionHead id="skills-heading" title={c.ui.nav.skills} />
      <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {c.skills.map((group) => (
          <div key={group.title} className="grid content-start gap-3 border-t border-ink pt-3">
            <h3 className="font-semibold">{group.title}</h3>
            <StackList stack={group.skills} label={group.title} />
          </div>
        ))}
      </div>
    </section>
  );
}

function About({ c }: { c: Content }) {
  return (
    <section id="about" className={`${wrap} grid gap-8`} aria-labelledby="about-heading">
      <SectionHead id="about-heading" title={c.ui.nav.about} />
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="grid max-w-[64ch] content-start gap-4 text-[1.05rem] leading-relaxed">
          {c.about.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <div className="grid content-start gap-4">
          <h3 className="label">{c.about.educationTitle}</h3>
          <ul className="grid gap-4">
            {c.about.education.map((item) => (
              <li key={item.title} className="border-l-2 border-accent pl-4">
                <p className="font-semibold">{item.title}</p>
                <p className="text-sm text-muted">
                  {item.org}
                  {item.detail && <> · {item.detail}</>}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact({ c }: { c: Content }) {
  const links = [
    { label: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
    { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", href: site.github, Icon: GitHubIcon },
  ];
  return (
    <footer id="contact" className="mt-6 bg-ink text-sheet">
      <div className={`${wrap} grid gap-6 py-14`}>
        <p className="label !text-sheet/70">{c.contact.title}</p>
        <p className="max-w-[40ch] font-display text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.1]">
          {c.contact.body}
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3">
          {links.map(({ label, href, Icon }) => (
            <li key={href}>
              <a
                href={href}
                {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 font-mono text-sm underline-offset-4 hover:underline"
              >
                <Icon className="size-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <p className="font-mono text-xs text-sheet/60">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}

export default async function Home({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const c = getContent(lang);

  return (
    <div id="top">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:bg-accent focus:px-3 focus:py-2 focus:text-sm focus:text-sheet"
      >
        {c.ui.skip}
      </a>
      <Header c={c} altHref={`/${otherLang(lang)}`} />
      <main className="grid gap-20 pb-20 sm:gap-24">
        <Hero c={c} />
        <Services c={c} />
        <section id="work" className={`${wrap} grid gap-8`} aria-labelledby="work-heading">
          <SectionHead id="work-heading" title={c.ui.nav.work} intro={c.ui.workIntro} />
          <div className="grid gap-8">
            {c.projects.map((project, i) => (
              <ProjectSheet key={project.slug} project={project} index={i} c={c} />
            ))}
          </div>
        </section>
        <Process c={c} />
        <OtherWork c={c} />
        <Skills c={c} />
        <About c={c} />
      </main>
      <Contact c={c} />
    </div>
  );
}
