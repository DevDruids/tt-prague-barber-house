import { site } from "@/lib/site";

import { CtaLink } from "./CtaLink";
import { InstagramIcon, PhoneIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Booking() {
  return (
    <section id="rezervace" className="border-y border-border bg-secondary py-24 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="eyebrow">Rezervace</p>
          <h2 className="display mt-7 text-[clamp(2.6rem,7.4vw,6.5rem)]">
            Váš další střih
            <br />
            <span className="italic text-primary">začíná zde.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
            Rezervujte si svůj termín jednoduše přes Instagram nebo telefon.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
            <CtaLink href={site.instagramUrl} target="_blank" rel="noopener noreferrer">
              <InstagramIcon className="size-4" />
              Napsat na Instagram
            </CtaLink>
            <CtaLink href={site.phoneHref} variant="outline">
              <PhoneIcon className="size-4" />
              Zavolat
            </CtaLink>
          </div>
          <p className="mt-10 text-[0.72rem] uppercase tracking-[0.28em] text-muted-foreground">
            {site.hoursDays} · {site.hoursTime}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
