import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Booking } from "@/components/site/Booking";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Services } from "@/components/site/Services";
import { site } from "@/lib/site";

const title = "T&T Barber Shop — pánský barbershop v Praze-Kunraticích";
const description =
  "Poctivé řemeslo, precizní střih a osobní přístup. Pánský střih, skin fade a úprava vousů. Otevřeno denně 10:00–20:00, rezervace přes Instagram nebo telefon.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: site.name,
  telephone: "+420774645888",
  sameAs: [site.instagramUrl],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    postalCode: "148 00",
    addressLocality: "Praha-Kunratice",
    addressCountry: "CZ",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "20:00",
  },
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "cs_CZ" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
