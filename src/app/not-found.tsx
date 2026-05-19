import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-24 text-center md:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Seite nicht gefunden</p>
      <h1 className="mt-4 font-serif text-4xl text-ink md:text-5xl">Diese Seite gibt es hier nicht mehr.</h1>
      <p className="mt-5 text-muted">Wir haben die Struktur modernisiert. Über die Startseite gelangen Sie schnell ans Ziel.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 text-sm font-semibold text-paper">
        Zur Startseite
      </Link>
    </div>
  );
}
