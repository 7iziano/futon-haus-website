# Futon-Haus Redesign

Neues Next.js-Projekt für den Relaunch von Futon-Haus nach dem Aufbau der Referenzseite Sleepy Bird, angepasst auf die Inhalte, Farben und Services von Futon-Haus.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion (Scroll-Reveal Animationen)

## Lokaler Start

```bash
npm install
npm run dev
```

Danach im Browser öffnen: [http://localhost:3000](http://localhost:3000)

## Enthaltene Seiten

- `/` Startseite (Hero, Marquee, Konzept, Phasen, Standorte, CTA, Testimonials, Ratgeber-Teaser)
- `/konzept`
- `/produkte`
- `/angebot`
- `/heidelberg`
- `/mobile-beratung`
- `/ratgeber`
- `/kontakt`
- `/impressum`
- `/datenschutz`

## SEO und Migration

- Redirects aus der alten WordPress-Struktur sind in `next.config.ts` hinterlegt.
- `sitemap.xml` wird über `src/app/sitemap.ts` generiert.
- `robots.txt` wird über `src/app/robots.ts` generiert.
- `LocalBusiness` Schema für Heidelberg ist in der Standortseite eingebunden.
