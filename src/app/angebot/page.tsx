import type { Metadata } from "next";
import { ScrollReveal } from "@/components/scroll-reveal";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Angebot | Futon-Haus",
  description:
    "Aktuelle Bestände, Ausstellungsstücke, Sonderpreise — Angebotsliste auf Anfrage.",
};

export default function AngebotPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8">
      <ScrollReveal>
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Angebot</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Aktuelle Verfügbarkeiten
        </h1>
      </ScrollReveal>

      <div className="mt-12 rounded-3xl border border-border bg-paper p-6 md:p-8">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-ink">Wir räumen auf</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Regelmäßig haben wir Ausstellungsstücke, Rückläufer oder neue Futons in verschiedenen Größen zum 
            reduzierten Preis. Diese Listen wechseln, daher fragen Sie gerne nach aktuellen Beständen.
          </p>
          <div className="mt-8">
            <p className="font-semibold text-accent">Anfrage</p>
            <p className="mt-2 text-sm text-muted">
              Rufen Sie uns an oder schreiben Sie, welche Größe Sie interessiert. Wir sagen Ihnen gerne, was gerade
              verfügbar ist.
            </p>
          </div>
          <div className="mt-8 space-y-2 text-sm">
            <p>
              <a
                href={`tel:${site.phoneHref}`}
                className="font-semibold text-accent hover:underline"
              >
                Telefon: {site.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${site.email}`}
                className="font-semibold text-accent hover:underline"
              >
                E-Mail: {site.email}
              </a>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
