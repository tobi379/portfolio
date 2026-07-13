import { nav, site } from "@/data/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-edge bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-3">
        <a href="#top" className="font-mono text-sm font-semibold">
          {site.name}
        </a>
        <div className="flex items-center gap-1 sm:gap-4">
          <nav aria-label="Main navigation" className="hidden sm:block">
            <ul className="flex gap-5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
