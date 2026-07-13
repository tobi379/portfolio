import { otherWork, type DeliveredSite } from "@/data/projects";
import { ArrowUpRightIcon } from "@/components/icons";
import { Section } from "@/components/section";

function SiteCard({ item }: { item: DeliveredSite }) {
  const content = (
    <>
      <span>
        <span className="block font-medium">{item.name}</span>
        <span className="block text-sm text-muted">{item.summary}</span>
      </span>
      {item.href && (
        <ArrowUpRightIcon className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
      )}
      {item.note && (
        <span className="shrink-0 font-mono text-xs text-muted">{item.note}</span>
      )}
    </>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.name} (opens in a new tab)`}
        className="group flex items-center justify-between gap-3 rounded-lg border border-edge bg-surface px-4 py-3 transition-colors hover:border-accent"
      >
        {content}
      </a>
    );
  }
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-edge bg-surface px-4 py-3">
      {content}
    </div>
  );
}

export function OtherWork() {
  return (
    <Section
      id="other-work"
      title="Other Work"
      intro="Products and client sites — built and delivered."
    >
      <div className="space-y-10">
        {otherWork.map((group) => (
          <div key={group.title}>
            <h3 className="font-mono text-xs font-medium uppercase tracking-widest text-muted">
              {group.title}
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <li key={item.name}>
                  <SiteCard item={item} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
