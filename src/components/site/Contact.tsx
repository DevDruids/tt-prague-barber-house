import { addressLine, mapsEmbed, mapsLink, site } from "@/lib/site";

import { Reveal } from "./Reveal";

const linkClass =
  "underline-offset-4 transition-colors duration-300 hover:text-primary hover:underline";

export function Contact() {
  return (
    <section id="kontakt" className="bg-background py-24 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">Kontakt</p>
            <h2 className="display mt-6 text-5xl sm:text-6xl xl:text-7xl">
              Navštivte
              <br />
              nás
            </h2>
          </Reveal>

          <Reveal delayMs={120}>
            <dl className="mt-12 border-t border-border">
              <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="eyebrow pt-1">Adresa</dt>
                <dd className="text-lg">
                  <span className="font-display text-2xl">{site.name}</span>
                  <address className="mt-1 not-italic text-foreground/85">
                    {site.address.street}
                    <br />
                    {site.address.city}
                  </address>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-3 inline-block text-sm text-primary ${linkClass}`}
                  >
                    Zobrazit na mapě
                  </a>
                </dd>
              </div>
              <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="eyebrow pt-1">Telefon</dt>
                <dd className="text-lg">
                  <a href={site.phoneHref} className={linkClass}>
                    {site.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="eyebrow pt-1">Otevřeno</dt>
                <dd className="text-lg">
                  {site.hoursDays}
                  <br />
                  <span className="text-foreground/85">{site.hoursTime}</span>
                </dd>
              </div>
              <div className="grid gap-2 border-b border-border py-6 sm:grid-cols-[9rem_minmax(0,1fr)]">
                <dt className="eyebrow pt-1">Instagram</dt>
                <dd className="text-lg">
                  <a
                    href={site.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {site.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal variant="image" className="lg:col-span-6 lg:col-start-7">
          <iframe
            title={`Mapa: ${site.name}, ${addressLine}`}
            src={mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-square w-full border border-border grayscale invert-[0.92] contrast-[0.9] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[560px]"
          />
        </Reveal>
      </div>
    </section>
  );
}
