import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { blogPosts } from "@/data/content";

export const metadata: Metadata = {
  title: "Ratgeber | Futon-Haus",
  description:
    "Praktische Tipps und Wissenswertes rund um Schlaf, Futons und Schlafberatung.",
};

export default function RatgeberPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-14 md:px-8">
      <ScrollReveal>
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent">Ratgeber</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-ink md:text-6xl">
          Wissenswertes zum Schlafen
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">
          Tipps aus der Praxis, Hintergründe zu Materialien und Konzepten.
        </p>
      </ScrollReveal>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {blogPosts.map((post, index) => (
          <ScrollReveal key={post.slug} delay={Math.min(index * 0.03, 0.25)}>
            <article className="flex flex-col rounded-3xl border border-border bg-paper p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-2">{post.category}</p>
              <h2 className="mt-2 font-serif text-2xl leading-tight text-ink">{post.title}</h2>
              <p className="mt-3 text-sm text-muted">{new Date(post.date).toLocaleDateString("de-DE")}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <Link
                href={`/ratgeber/${post.slug}`}
                className="mt-5 inline-flex text-sm font-semibold text-accent hover:underline"
              >
                Artikel lesen →
              </Link>
            </article>
          </ScrollReveal>
        ))}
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
