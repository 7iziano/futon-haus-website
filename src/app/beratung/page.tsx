import type { Metadata } from "next";
import { ScrollReveal } from "@/components/scroll-reveal";
import { site, locations } from "@/data/content";

export const metadata: Metadata = {
  title: "Beratung | Futon-Haus",
  description:
    "Beratung und Showroom in Heidelberg. Regionale Termine in Freiburg, Stuttgart und München.",
};

export default function BeratungPage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Futon-Haus",
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/logo.png`,
    telephone: "+49 6221 760538",
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mannheimer Str 288 (Nebengebäude)",
      postalCode: "69123",
      addressLocality: "Heidelberg",
      addressCountry: "DE",
    },
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}`,
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <ScrollReveal>
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Beratung</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Vor Ort oder zu Hause
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          Wir beraten Sie in Heidelberg oder kommen zu Ihnen in die Region. Alle Termine nach Vereinbarung.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {locations.map((location, index) => (
          <ScrollReveal key={location.title} delay={index * 0.07}>
            <article className="rounded-3xl border border-border bg-paper p-6">
              <h2 className="font-serif text-2xl text-ink">{location.title}</h2>
              {location.subtitle && (
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-accent-2">
                  {location.subtitle}
                </p>
              )}
              <p className="mt-4 text-sm text-muted">{location.address}</p>
              {location.hours && <p className="mt-2 text-sm text-muted">{location.hours}</p>}
            </article>
          </ScrollReveal>
        ))}
      </div>

      <section className="mt-12 rounded-3xl border border-border bg-paper p-6 md:p-8">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-ink">Kontakt & Terminabsprache</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">Telefonisch</p>
              <a href={`tel:${site.phoneHref}`} className="mt-2 text-sm font-semibold text-accent hover:underline">
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">E-Mail</p>
              <a href={`mailto:${site.email}`} className="mt-2 text-sm font-semibold text-accent hover:underline">
                {site.email}
              </a>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted">
            Termine sind möglich bis 20:00 Uhr. Lassen Sie sich Zeit für eine entspannte Beratung.
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
