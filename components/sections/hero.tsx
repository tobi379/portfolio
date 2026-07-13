import { site } from "@/data/site";
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";

const socialLinks = [
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: "Email", href: `mailto:${site.email}`, Icon: MailIcon },
];

export function Hero() {
  return (
    <Reveal>
      <div className="mx-auto max-w-3xl px-6 pb-10 pt-16 sm:pt-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {site.name}
        </h1>
        <p className="mt-6 max-w-2xl text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
          {site.headline}
        </p>
        <p className="mt-5 max-w-2xl leading-relaxed text-muted">
          {site.subline}
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={site.cv}
            download
            className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            <DownloadIcon className="size-4" />
            Download CV
          </a>
          <ul className="flex items-center gap-1">
            {socialLinks.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="inline-flex rounded-md p-2.5 text-muted transition-colors hover:text-accent"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
