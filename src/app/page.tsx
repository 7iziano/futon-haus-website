import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { blogPosts, locations, marqueeItems, painPoints, phases, site } from "@/data/content";

export default function Home() {
  const latestPosts = blogPosts.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border bg-sand">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 pb-20 pt-20 md:grid-cols-2 md:px-8 md:pb-24 md:pt-24">
          <ScrollReveal>
            <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">
              Schlafberatung seit 1985
            </p>
            <h1 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-ink md:text-6xl">
              Schlafen, wie es sich anfühlen sollte.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Individuelle Beratung. Probeliegen vor Ort oder zu Hause. 4-Wochen-Testphase ohne Risiko.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/beratung"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-paper transition hover:opacity-90"
              >
                Beratung buchen
              </Link>
              <a
                href={`tel:${site.phoneHref}`}
                className="rounded-full border border-border px-6 py-3 text-sm font-semibold text-ink transition hover:bg-paper"
              >
                Jetzt anrufen
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="h-full min-h-[280px] rounded-3xl border border-border bg-gradient-to-br from-panel via-[#2a241e] to-[#3a322a] p-6 md:min-h-[420px]">
              <div className="flex h-full items-end rounded-2xl border border-paper/15 bg-[radial-gradient(circle_at_20%_20%,rgba(248,244,236,0.18),transparent_45%),radial-gradient(circle_at_75%_80%,rgba(154,123,79,0.3),transparent_40%)] p-6">
                <p className="max-w-xs text-sm leading-relaxed text-paper/90">
                  Manchmal ist der beste Schlaf der, den man nicht erwartet hat. Wir helfen Ihnen, ihn zu finden.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="overflow-hidden border-b border-border bg-panel py-4">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span key={`${item}-${index}`} className="marquee-item">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8 md:py-20">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Unser Konzept</p>
          <h2 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-ink md:text-5xl">
            Drei Grundsätze für besseren Schlaf
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {phases.map((phase, index) => (
            <ScrollReveal key={phase.title} delay={index * 0.07}>
              <article className="h-full rounded-3xl border border-border bg-background p-6">
                <h3 className="font-serif text-2xl text-ink">{phase.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">{phase.text}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <Link
            href="/konzept"
            className="mt-7 inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-sand"
          >
            Mehr zum Konzept
          </Link>
        </ScrollReveal>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8 md:py-20">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Standorte</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-5xl">
            Beratung in Ihrer Nähe
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {locations.map((location, index) => (
            <ScrollReveal key={location.title} delay={index * 0.07}>
              <article className="rounded-3xl border border-border bg-paper p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent">
                  {location.subtitle}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-ink">{location.title}</h3>
                <p className="mt-4 text-sm text-muted">{location.address}</p>
                {location.hours && <p className="mt-1 text-sm text-muted">{location.hours}</p>}
                <Link href={location.href} className="mt-5 inline-flex text-sm font-semibold text-accent hover:underline">
                  {location.cta} →
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:px-8 md:py-20">
          <ScrollReveal>
            <h2 className="font-serif text-3xl leading-tight text-paper md:text-5xl">
              Warum Menschen zu uns kommen
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-paper/80">
              Viele Anlässe können ein Zeichen sein, dass die richtige Liegebasis fehlt.
            </p>
          </ScrollReveal>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {painPoints.map((point, index) => (
              <ScrollReveal key={point} delay={index * 0.04}>
                <div className="rounded-2xl border border-paper/25 bg-paper/10 px-4 py-3 text-sm text-paper">
                  {point}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-8 md:py-20">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Ratgeber</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-5xl">
            Aktuelles aus der Praxis
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {latestPosts.map((post, index) => (
            <ScrollReveal key={post.slug} delay={index * 0.07}>
              <article className="rounded-3xl border border-border bg-paper p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-2">{post.category}</p>
                <h3 className="mt-2 font-serif text-2xl leading-tight text-ink">{post.title}</h3>
                <p className="mt-3 text-sm text-muted">{new Date(post.date).toLocaleDateString("de-DE")}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                <Link href={`/ratgeber/${post.slug}`} className="mt-5 inline-flex text-sm font-semibold text-accent hover:underline">
                  Lesen →
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <Link
            href="/ratgeber"
            className="mt-10 inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-sand"
          >
            Alle Beiträge
          </Link>
        </ScrollReveal>
      </section>

      <section className="border-y border-border bg-panel">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center md:px-8 md:py-20">
          <ScrollReveal>
            <h2 className="font-serif text-3xl leading-tight text-paper md:text-5xl">
              Bereit für besseren Schlaf?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-paper/80">
              Lassen Sie sich beraten — unverbindlich und ohne Verkaufsdruck.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href={`tel:${site.phoneHref}`}
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-paper transition hover:opacity-90"
              >
                {site.phoneDisplay}
              </a>
              <Link
                href="/kontakt"
                className="rounded-full border border-paper/45 bg-paper/10 px-6 py-3 text-sm font-semibold text-[#f8f4ec] transition hover:bg-paper/20"
              >
                Nachricht senden
              </Link>
              <a
                href={`mailto:${site.email}`}
                className="rounded-full border border-paper/45 bg-paper/10 px-6 py-3 text-sm font-semibold text-[#f8f4ec] transition hover:bg-paper/20"
              >
                E-Mail schreiben
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
