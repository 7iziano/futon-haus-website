import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum | Futon-Haus",
  description: "Impressum — Angaben gemäß § 5 TMG.",
};

export default function ImpressumPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-14 md:px-8">
      <h1 className="font-serif text-4xl text-ink md:text-5xl">Impressum</h1>
      <div className="mt-8 space-y-6 rounded-3xl border border-border bg-paper p-6 text-sm leading-relaxed text-muted">
        <p className="text-ink">
          Impressum Angaben gemäß § 5 TMG: Norbert Czyzewski
          <br />
          <br />
          FUTON_HAUS Mannheimer Str 288 69123 Heidelberg
          <br />
          <br />
          Kontakt: Telefon: 0 62 21 – 76 05 38
          <br />
          <br />
          Design &amp; Code: futon-haus.de und zaubzer.de
          <br />
          <br />
          E-Mail:{" "}
          <a href="mailto:info@futon-haus.de" className="text-accent underline-offset-2 hover:underline">
            info@futon-haus.de
          </a>
          <br />
          <br />
          Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz: DE191745069
          <br />
          <br />
          Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:
        </p>
        <p>
          Haftungsausschluss (Disclaimer), Datenschutzerklärung und weitergehende rechtliche Hinweise werden auf
          dieser Website direkt bereitgestellt.
        </p>
      </div>
    </div>
  );
}
