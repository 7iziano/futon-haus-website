import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz | Futon-Haus",
  description:
    "Datenschutzhinweise des Futon-Haus für Kontaktformular und Kontaktaufnahme.",
};

export default function DatenschutzPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-14 md:px-8">
      <h1 className="font-serif text-4xl text-ink md:text-5xl">Datenschutz</h1>
      <div className="mt-8 space-y-6 rounded-3xl border border-border bg-paper p-6 text-sm leading-relaxed text-muted">
        <p>
          Diese Seite enthält die wichtigsten Datenschutzhinweise für die Kontaktaufnahme mit dem Futon-Haus.
        </p>
        <section className="rounded-2xl border border-border bg-background p-4">
          <h2 className="font-semibold text-ink">Kontaktformular (Auszug vom Original)</h2>
          <p className="mt-3">
            Kontaktformular
            <br />
            <br />
            Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der
            von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns
            gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
          </p>
        </section>
      </div>
    </div>
  );
}
