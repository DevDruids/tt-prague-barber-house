import heroImage from "@/assets/hero.webp.asset.json";
import { site } from "@/lib/site";

import { CtaLink } from "./CtaLink";

export function Hero() {
  return (
    <section id="domu" className="relative isolate flex min-h-svh flex-col justify-end">
      <img
        src={heroImage.url}
        alt="Barber stříhá zákazníka nůžkami v tlumeně osvětleném barbershopu"
        fetchPriority="high"
        width={1792}
        height={1008}
        className="absolute inset-0 -z-20 size-full object-cover object-[68%_center] lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-background/40 lg:bg-linear-to-r lg:from-background/85 lg:via-background/35 lg:to-background/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-background to-transparent" />

      <div className="mx-auto w-full max-w-[1440px] px-5 pt-32 pb-10 sm:px-8 lg:px-14 lg:pb-14">
        <p className="eyebrow">Barbershop · Praha</p>
        <h1 className="display mt-6 max-w-5xl text-[clamp(2.1rem,6.4vw,5.75rem)]">
          <span className="block text-[0.62em] leading-[1.25]">Styl, který</span>
          <span className="block">
            <span className="pr-[0.12em] italic text-primary">mluví</span>{" "}
            <span className="text-[0.62em]">za vás.</span>
          </span>
        </h1>
        <p className="mt-7 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
          Poctivé řemeslo, precizní střih a osobní přístup. Objevte T&amp;T Barber Shop.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <CtaLink href="#rezervace">Objednat se</CtaLink>
          <CtaLink href="#sluzby" variant="outline">
            Naše služby
          </CtaLink>
        </div>

        <div className="mt-14 flex items-end justify-between gap-6 border-t border-border pt-6 lg:mt-20">
          <dl className="flex flex-wrap gap-x-12 gap-y-4 text-sm">
            <div>
              <dt className="eyebrow">Otevřeno</dt>
              <dd className="mt-2 text-foreground/90">
                {site.hoursDays}, {site.hoursTime}
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Telefon</dt>
              <dd className="mt-2">
                <a
                  href={site.phoneHref}
                  className="text-foreground/90 transition-colors hover:text-primary"
                >
                  {site.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
          <a
            href="#o-nas"
            className="hidden shrink-0 items-center gap-4 text-[0.68rem] font-medium uppercase tracking-[0.3em] text-foreground/75 transition-colors hover:text-primary sm:flex"
          >
            Dolů
            <span className="relative block h-12 w-px overflow-hidden bg-foreground/20">
              <span className="scroll-line absolute inset-0 bg-primary" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
