import type { Metadata } from "next";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Konzept | Futon-Haus",
  description:
    "Unser Konzept: Beratung, eigene Herstellung, Testphase zu Hause — statt Schnellkauf.",
};

export default function KonzeptPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8">
      <ScrollReveal>
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Konzept</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Wie wir arbeiten
        </h1>
      </ScrollReveal>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <ScrollReveal>
          <article className="rounded-3xl border border-border bg-paper p-6 md:p-8">
            <h2 className="font-serif text-3xl text-ink">Schlafberatung</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Individuelle Lösungen statt Standard-Ratschläge. Wir analysieren Ihre Schlafsituation, hören zu und 
              empfehlen nur, was wirklich passt. Basis jeder guten Lösung ist ein echtes Verständnis Ihrer Situation.
            </p>
          </article>
        </ScrollReveal>
        <ScrollReveal delay={0.07}>
          <article className="rounded-3xl border border-border bg-paper p-6 md:p-8">
            <h2 className="font-serif text-3xl text-ink">Eigene Herstellung</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Seit 1985 stellen wir in Heidelberg her. Das bedeutet: alle Größen sind möglich. Alle Anforderungen. 
              Auch ungewöhnliche. Wir können flexibel reagieren und Ihren Wünschen entsprechen.
            </p>
          </article>
        </ScrollReveal>
      </div>

      <div className="mt-6 rounded-3xl border border-border bg-panel p-6 md:p-8">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-paper">4-Wochen-Testphase</h2>
          <p className="mt-4 text-sm leading-relaxed text-paper">
            Der Kauf ist erst abgeschlossen, wenn Sie nach vier Wochen zu Hause wirklich zufrieden sind. 
            Das ist unser Versprechen. Sie schlafen nicht nur in der Beratung — Sie testen in Ihrem echten Alltag.
          </p>
        </ScrollReveal>
      </div>

      <div className="mt-12">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-ink">Der Prozess</h2>
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-border bg-paper p-4">
              <p className="font-semibold text-ink">1. Beratungsgespräch</p>
              <p className="mt-2 text-sm text-muted">
                Wir sprechen über Ihre Schlafgewohnheiten, Ihre Beschwerden, Ihre Wünsche.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-paper p-4">
              <p className="font-semibold text-ink">2. Probeliegen</p>
              <p className="mt-2 text-sm text-muted">
                Sie testen verschiedene Optionen bei uns im Showroom oder wir bereiten einen Heimtest vor.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-paper p-4">
              <p className="font-semibold text-ink">3. Vier Wochen testen</p>
              <p className="mt-2 text-sm text-muted">
                Sie nehmen Ihr System mit nach Hause und schlafen damit im Alltag. Das ist die echte Prüfung.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-paper p-4">
              <p className="font-semibold text-ink">4. Rückmeldung</p>
              <p className="mt-2 text-sm text-muted">
                Nach vier Wochen besprechen wir, wie es Ihnen geht. Erst danach ist die Sache endgültig abgeschlossen.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
