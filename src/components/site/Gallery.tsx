import beardImage from "@/assets/gallery-beard.webp.asset.json";
import classicImage from "@/assets/gallery-classic.webp.asset.json";
import fadeImage from "@/assets/gallery-fade.webp.asset.json";
import workImage from "@/assets/gallery-work.webp.asset.json";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

const photos = [
  {
    src: fadeImage.url,
    alt: "Čerstvý skin fade s ostrou konturou, pohled zezadu",
    caption: "Skin fade",
    width: 1152,
    height: 1440,
    layout: "md:col-span-5",
    aspect: "aspect-[4/5]",
  },
  {
    src: beardImage.url,
    alt: "Barber upravuje zákazníkovi plnovous břitvou a hřebenem",
    caption: "Úprava vousů",
    width: 1472,
    height: 1104,
    layout: "md:col-span-7",
    aspect: "aspect-[4/3]",
  },
  {
    src: workImage.url,
    alt: "Barber při práci se strojkem na vlasech zákazníka",
    caption: "Práce v křesle",
    width: 1472,
    height: 1104,
    layout: "md:col-span-7",
    aspect: "aspect-[4/3]",
  },
  {
    src: classicImage.url,
    alt: "Muž s klasickým pánským střihem s pěšinkou a upraveným vousem",
    caption: "Klasický střih",
    width: 1152,
    height: 1440,
    layout: "md:col-span-5 md:-mt-10 lg:-mt-16",
    aspect: "aspect-[4/5]",
  },
];

export function Gallery() {
  return (
    <section id="galerie" className="bg-background py-24 lg:py-40">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Galerie</p>
            <h2 className="display mt-6 text-5xl sm:text-6xl xl:text-7xl">Naše práce</h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Fade, klasika i vousy. Každý střih děláme tak, aby držel tvar i dlouho po odchodu.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-12 md:items-start md:gap-8 lg:mt-20 lg:gap-10">
          {photos.map((photo) => (
            <figure key={photo.caption} className={cn("group", photo.layout)}>
              <Reveal variant="image" className="overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  width={photo.width}
                  height={photo.height}
                  className={cn(
                    "w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105",
                    photo.aspect,
                  )}
                />
              </Reveal>
              <figcaption className="mt-4 flex items-center gap-4 text-[0.68rem] uppercase tracking-[0.3em] text-muted-foreground">
                <span className="h-px w-8 bg-primary transition-all duration-500 group-hover:w-14" />
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-12 text-xs text-muted-foreground">Ilustrační fotografie.</p>
      </div>
    </section>
  );
}
