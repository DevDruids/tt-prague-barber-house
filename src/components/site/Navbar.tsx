import { useEffect, useState } from "react";

import { navLinks, site } from "@/lib/site";
import { cn } from "@/lib/utils";

import { CtaLink } from "./CtaLink";
import { Logo } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled || open ? "border-border bg-background" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-14">
        <a href="#domu" aria-label="T&T Barber Shop — domů" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Hlavní navigace" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-2 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-foreground/85 transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <CtaLink href="#rezervace" size="sm" className="hidden sm:inline-flex">
            Objednat se
          </CtaLink>
          <button
            type="button"
            aria-label={open ? "Zavřít menu" : "Otevřít menu"}
            aria-expanded={open}
            aria-controls="mobilni-menu"
            onClick={() => setOpen((value) => !value)}
            className="relative flex size-12 items-center justify-center lg:hidden"
          >
            <span
              className={cn(
                "absolute h-px w-7 bg-foreground transition-transform duration-300",
                open ? "rotate-45" : "-translate-y-1.5",
              )}
            />
            <span
              className={cn(
                "absolute h-px w-7 bg-foreground transition-transform duration-300",
                open ? "-rotate-45" : "translate-y-1.5",
              )}
            />
          </button>
        </div>
      </div>

      <div
        id="mobilni-menu"
        hidden={!open}
        className="fixed inset-x-0 top-18 bottom-0 overflow-y-auto bg-background lg:hidden"
      >
        <div className="flex min-h-full flex-col justify-between px-5 pt-10 pb-8 sm:px-8">
          <nav aria-label="Mobilní navigace">
            <ul>
              {navLinks.map((link, index) => (
                <li key={link.href} className="border-b border-border">
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5"
                  >
                    <span className="display text-4xl">{link.label}</span>
                    <span className="text-xs tracking-[0.3em] text-primary">0{index + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-10 space-y-6">
            <p className="text-sm text-muted-foreground">
              {site.hoursDays}, {site.hoursTime}
            </p>
            <div className="grid gap-3">
              <CtaLink href="#rezervace" onClick={() => setOpen(false)}>
                Objednat se
              </CtaLink>
              <CtaLink href={site.phoneHref} variant="outline">
                {site.phoneDisplay}
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
