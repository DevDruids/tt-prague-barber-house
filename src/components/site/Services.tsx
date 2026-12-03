import { formatPrice, services, site } from "@/lib/site";

import { Reveal } from "./Reveal";

export function Services() {
  return (
    <section id="sluzby" className="bg-card py-24 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <p className="eyebrow">Služby</p>
            <h2 className="display mt-6 text-5xl sm:text-6xl xl:text-7xl">
              Naše
              <br />
              služby
            </h2>
            <p className="mt-8 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Aktuální ceny vám rádi sdělíme po telefonu{" "}
              <a href={site.phoneHref} className="text-foreground underline-offset-4 hover:text-primary hover:underline">
                {site.phoneDisplay}
              </a>{" "}
              nebo ve zprávě na Instagramu.
            </p>
          </Reveal>
        </div>

        <ul className="border-t border-border lg:col-span-7 lg:col-start-6">
          {services.map((service, index) => (
            <li key={service.name} className="border-b border-border">
              <Reveal delayMs={index * 80}>
                <div className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-8 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-8 lg:py-10">
                  <span className="pt-2 text-xs tracking-[0.3em] text-primary">0{index + 1}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-3xl transition-colors duration-300 group-hover:text-primary sm:text-4xl">
                      {service.name}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <p className="col-start-2 mt-4 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-foreground/85 sm:col-start-3 sm:mt-0">
                    {formatPrice(service.priceCzk)}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
