import { Reveal } from "@/components/reveal";

type SectionProps = {
  id: string;
  title: string;
  /** Optional line under the title. */
  intro?: string;
  children: React.ReactNode;
};

/** Page section with a consistent heading, width and vertical rhythm. */
export function Section({ id, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-20">
      <Reveal>
        <div className="mx-auto max-w-3xl px-6 py-10 sm:py-12">
          <h2
            id={`${id}-heading`}
            className="font-mono text-sm font-medium uppercase tracking-widest text-accent"
          >
            {title}
          </h2>
          {intro && <p className="mt-3 text-muted">{intro}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
