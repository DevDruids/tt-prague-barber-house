// Single source of truth for business details and editable content.
// Edit values here; every section reads from this file.

export const site = {
  name: "T&T Barber Shop",
  phoneDisplay: "+420 774 645 888",
  phoneHref: "tel:+420774645888",
  instagramHandle: "@tt_barbershop_2022",
  instagramUrl: "https://www.instagram.com/tt_barbershop_2022/",
  hoursDays: "Pondělí – Neděle",
  hoursTime: "10:00 – 20:00",
  address: {
    street: "Chemická 953",
    city: "148 00 Praha-Kunratice",
  },
} as const;

export const addressLine = `${site.address.street}, ${site.address.city}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(addressLine)}&z=15&output=embed`;

export const navLinks = [
  { href: "#domu", label: "Domů" },
  { href: "#sluzby", label: "Služby" },
  { href: "#o-nas", label: "O nás" },
  { href: "#galerie", label: "Galerie" },
  { href: "#kontakt", label: "Kontakt" },
] as const;

export type Service = {
  name: string;
  description: string;
  /** Price in CZK. Leave null until the real price is confirmed. */
  priceCzk: number | null;
};

export const services: Service[] = [
  {
    name: "Pánský střih",
    description: "Střih na míru tvaru hlavy, typu vlasů a vašemu stylu.",
    priceCzk: null,
  },
  {
    name: "Skin Fade",
    description: "Plynulý přechod od kůže po délku nahoře. Čisté linie, precizní provedení.",
    priceCzk: null,
  },
  {
    name: "Úprava vousů",
    description: "Tvarování, zastřižení a ostré kontury pro upravený a výrazný vous.",
    priceCzk: null,
  },
  {
    name: "Střih a vousy",
    description: "Kompletní péče o vlasy i vousy během jedné návštěvy.",
    priceCzk: null,
  },
];

export const PRICE_ON_REQUEST = "Cena na dotaz";

/** A service without a confirmed price shows "Cena na dotaz", never a made-up number. */
export function formatPrice(priceCzk: number | null): string {
  if (priceCzk === null) return PRICE_ON_REQUEST;
  return `${priceCzk.toLocaleString("cs-CZ")} Kč`;
}
