import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Kontakt | Futon-Haus",
  description:
    "Erreichen Sie uns telefonisch oder per E-Mail für eine Beratung.",
};

interface ContactPageProps {
  searchParams: {
    thema?: string;
    vorlage?: string;
  };
}

export default function KontaktPage({ searchParams }: ContactPageProps) {
  const contactThema = searchParams.thema || "";
  const contactVorlage = searchParams.vorlage || "";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8">
      <ScrollReveal>
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Kontakt</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Wir sind für Sie da
        </h1>
      </ScrollReveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        <ScrollReveal>
          <article className="rounded-3xl border border-border bg-paper p-6">
            <h2 className="font-serif text-3xl text-ink">Direkte Wege</h2>
            <div className="mt-6 space-y-4 text-sm">
              <div>
                <p className="font-semibold text-accent">Telefon</p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="mt-1 text-muted hover:text-accent hover:underline"
                >
                  {site.phoneDisplay}
                </a>
              </div>
              <div>
                <p className="font-semibold text-accent">E-Mail</p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-1 text-muted hover:text-accent hover:underline"
                >
                  {site.email}
                </a>
              </div>
              <div>
                <p className="font-semibold text-accent">Adresse</p>
                <p className="mt-1 text-muted">{site.address}</p>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block text-sm text-accent hover:underline"
                >
                  In Google Maps →
                </a>
              </div>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <article className="rounded-3xl border border-border bg-paper p-6">
            <h2 className="font-serif text-3xl text-ink">Anfrage-Formular</h2>
            <p className="mt-4 text-sm text-muted">
              Zum Veranschaulichen. Versand folgt noch.
            </p>
            <form className="mt-4 space-y-3">
              <input
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-ink"
                placeholder="Name"
                type="text"
              />
              <input
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-ink"
                placeholder="E-Mail"
                type="email"
              />
              {contactThema && (
                <input
                  className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-ink"
                  placeholder="Thema"
                  type="text"
                  defaultValue={contactThema}
                  disabled
                />
              )}
              <textarea
                className="min-h-[130px] w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm text-ink"
                placeholder="Ihre Nachricht"
                defaultValue={contactVorlage}
              />
              <button
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-paper transition hover:opacity-90 disabled:opacity-50"
                type="button"
                disabled
              >
                Demo-Formular (kein Versand)
              </button>
            </form>
            <p className="mt-4 text-xs text-muted">
              Bitte nutzen Sie Telefon, E-Mail oder die Kontaktdaten oben.
            </p>
          </article>
        </ScrollReveal>
      </div>

      <Link
        href="/"
        className="mt-12 inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-sand"
      >
        Zurück zur Startseite
      </Link>
    </div>
  );
}
