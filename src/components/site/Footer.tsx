import { addressLine, navLinks, site } from "@/lib/site";

import { Logo } from "./Logo";

const linkClass = "transition-colors duration-300 hover:text-primary";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-14 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#domu" aria-label="T&T Barber Shop — zpět nahoru">
              <Logo />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {addressLine}
              <br />
              {site.hoursDays}, {site.hoursTime}
            </p>
          </div>

          <nav aria-label="Navigace v patičce" className="md:col-span-3">
            <p className="eyebrow">Menu</p>
            <ul className="mt-5 space-y-3 text-sm text-foreground/85">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="eyebrow">Rezervace</p>
            <ul className="mt-5 space-y-3 text-sm text-foreground/85">
              <li>
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Instagram {site.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-14 border-t border-border pt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {site.name}. Všechna práva vyhrazena.
        </p>
      </div>
    </footer>
  );
}
