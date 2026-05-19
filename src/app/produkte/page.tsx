import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { products } from "@/data/content";

export const metadata: Metadata = {
  title: "Produkte | Futon-Haus",
  description:
    "Schlafsysteme, Futons, Matratzen, Bettgestelle und Zubehör — alle Details auf Anfrage.",
};

export default function ProduktePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8">
      <ScrollReveal>
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Produkte</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Unser Sortiment
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          Jedes System wird nach Ihren Wünschen gebaut. Alle Größen, alle Anforderungen. Fragen Sie nach Details.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => (
          <ScrollReveal key={product.id} delay={Math.min(index * 0.05, 0.2)}>
            <article className="flex flex-col rounded-3xl border border-border bg-paper p-6">
              <div className="flex-1">
                <h2 className="font-serif text-2xl text-ink">{product.title}</h2>
                <p className="mt-2 text-sm font-semibold text-accent">{product.spec}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{product.description}</p>
              </div>
              <Link
                href={`/kontakt?thema=${encodeURIComponent(product.title)}&vorlage=Ich%20bin%20interessiert%20an%3A%20${encodeURIComponent(product.title)}`}
                className="mt-6 inline-block rounded-full bg-accent px-5 py-2 text-sm font-semibold text-paper transition hover:opacity-90"
              >
                Anfragen
              </Link>
            </article>
          </ScrollReveal>
        ))}
      </div>

      <section className="mt-12 rounded-3xl border border-border bg-paper p-6 md:p-8">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-ink">Zusätzliche Ausstattungen</h2>
          <ul className="mt-6 space-y-2 text-sm text-muted">
            <li>• Lattenroste — starr oder luftgelagert</li>
            <li>• Zudecken in allen Größen</li>
            <li>• Unterbetten</li>
            <li>• Kopfkissen und Polster</li>
            <li>• Bettwäsche und Bezüge</li>
            <li>• Lösungen für Kinder</li>
          </ul>
          <p className="mt-6 text-sm text-muted">
            Alle Details erfahren Sie gerne in einem persönlichen Gespräch.
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
