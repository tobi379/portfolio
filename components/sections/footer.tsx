import { site } from "@/data/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

const contactLinks = [
  { label: "GitHub", href: site.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { label: site.email, href: `mailto:${site.email}`, Icon: MailIcon },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-edge">
      <Reveal>
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h2 className="font-mono text-sm font-medium uppercase tracking-widest text-accent">
            Contact
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed">
            Open to backend and full-stack opportunities. The fastest way to
            reach me is by email.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {contactLinks.map(({ label, href, Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(href.startsWith("http") && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
                >
                  <Icon className="size-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </footer>
  );
}
