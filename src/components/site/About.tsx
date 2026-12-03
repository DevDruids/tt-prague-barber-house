import shopImage from "@/assets/shop-real.webp.asset.json";

import { Reveal } from "./Reveal";

const principles = [
  { title: "Řemeslo", text: "Čistá práce nůžkami i strojkem, bez kompromisů." },
  { title: "Detail", text: "Kontury, přechody a linie dotažené do konce." },
  { title: "Přístup", text: "Posloucháme, poradíme a střih přizpůsobíme právě vám." },
];

export function About() {
  return (
    <section id="o-nas" className="bg-background py-24 lg:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="lg:col-span-5 lg:pt-10">
          <Reveal>
            <p className="eyebrow">O nás</p>
            <h2 className="display mt-6 text-5xl sm:text-6xl xl:text-7xl">
              Více než
              <br />
              jen <span className="italic text-primary">střih.</span>
            </h2>
          </Reveal>
          <Reveal delayMs={120} className="mt-9 max-w-md space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              T&amp;T Barber Shop je místo, kde se střih nebere jako rutina. Každý, kdo si k nám
              sedne do křesla, dostane čas, plnou pozornost a poctivou práci od začátku až po
              finální úpravu.
            </p>
            <p>
              Nejde nám o rychlost. Jde nám o to, abyste odcházeli s účesem, který vám opravdu
              sedí, a s pocitem, že se o vás někdo postaral.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:pl-10">
          <figure className="relative">
            <div
              aria-hidden="true"
              className="absolute -top-4 -right-4 hidden h-full w-full border border-border lg:block"
            />
            <Reveal variant="image" className="relative overflow-hidden">
              <img
                src={shopImage.url}
                alt="Interiér T&T Barber Shop: barbeři při práci u cihlové stěny se zrcadly"
                loading="lazy"
                width={1003}
                height={472}
                className="aspect-[4/3] w-full object-cover brightness-90 contrast-105 sepia-[0.18] sm:aspect-[16/10]"
              />
            </Reveal>
            <figcaption className="mt-5 flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.3em] text-muted-foreground">
              <span className="h-px w-10 bg-primary" />
              T&amp;T Barber Shop, Praha-Kunratice
            </figcaption>
          </figure>
        </div>

        <ol className="grid gap-0 border-t border-border lg:col-span-12 lg:mt-14 lg:grid-cols-3">
          {principles.map((item, index) => (
            <li
              key={item.title}
              className="border-b border-border py-8 lg:border-b-0 lg:border-l lg:px-10 lg:py-10 lg:first:border-l-0 lg:first:pl-0"
            >
              <Reveal delayMs={index * 100}>
                <span className="text-xs tracking-[0.3em] text-primary">0{index + 1}</span>
                <h3 className="mt-4 font-display text-3xl">{item.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
