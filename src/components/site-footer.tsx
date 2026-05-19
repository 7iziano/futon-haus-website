import Link from "next/link";
import { site } from "@/data/content";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border bg-panel">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <p className="text-lg font-semibold text-paper">{site.name}</p>
          <p className="mt-3 text-sm leading-relaxed text-paper/80">{site.tagline}</p>
          <p className="mt-2 text-sm leading-relaxed text-paper/70">{site.address}</p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-paper/80">Kontakt</p>
          <ul className="mt-3 space-y-2 text-sm text-paper/80">
            <li>
              Telefon:{" "}
              <a className="hover:text-paper" href={`tel:${site.phoneHref}`}>
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              E-Mail:{" "}
              <a className="hover:text-paper" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </li>
            <li>
              <a className="hover:text-paper" href={site.mapsUrl} target="_blank" rel="noreferrer">
                In Google Maps öffnen
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-paper/80">Rechtliches</p>
          <div className="mt-3 flex flex-col gap-2 text-sm text-paper/80">
            <Link className="hover:text-paper" href="/impressum">
              Impressum
            </Link>
            <Link className="hover:text-paper" href="/datenschutz">
              Datenschutz
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
