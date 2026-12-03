import Link from "next/link";
import { site } from "@/data/site";
import type { Content } from "@/data/types";
import { ThemeToggle } from "@/components/theme-toggle";

/** Sticky top bar. `altHref` is this same page in the other language. */
export function Header({ c, altHref }: { c: Content; altHref: string }) {
  const home = `/${c.lang}`;
  const nav = [
    { label: c.ui.nav.services, href: `${home}#services` },
    { label: c.ui.nav.work, href: `${home}#work` },
    { label: c.ui.nav.process, href: `${home}#process` },
    { label: c.ui.nav.contact, href: `${home}#contact` },
  ];
  return (
    <header className="sticky top-0 z-10 border-b border-rule bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href={home} className="font-display text-lg font-bold tracking-tight">
          {site.name}
        </Link>
        <div className="flex items-center gap-2 sm:gap-5">
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex gap-5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href={altHref}
            hrefLang={c.lang === "en" ? "es" : "en"}
            className="border border-rule px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {c.ui.switchLang}
          </Link>
          <ThemeToggle toLight={c.ui.themeToLight} toDark={c.ui.themeToDark} />
        </div>
      </div>
    </header>
  );
}
