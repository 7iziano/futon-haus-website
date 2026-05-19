import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";
import { blogPosts } from "@/data/content";

interface RatgeberArticleProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: RatgeberArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  return {
    title: post ? `${post.title} | Futon-Haus` : "Ratgeber | Futon-Haus",
    description: post ? post.excerpt : "Ratgeber-Beitrag",
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function RatgeberArticlePage({ params }: RatgeberArticleProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-20 md:px-8">
        <p className="text-muted">Artikel nicht gefunden.</p>
        <Link href="/ratgeber" className="mt-4 inline-flex text-accent hover:underline">
          Zurück zum Ratgeber
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-20 pt-14 md:px-8">
      <Link href="/ratgeber" className="inline-flex text-sm font-semibold text-accent hover:underline">
        ← Zurück zum Ratgeber
      </Link>

      <ScrollReveal>
        <article className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-2">{post.category}</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight text-ink md:text-5xl">{post.title}</h1>
          <p className="mt-4 text-sm text-muted">{new Date(post.date).toLocaleDateString("de-DE", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}</p>

          <div className="mt-8 space-y-6 rounded-3xl border border-border bg-paper p-8 text-base leading-relaxed text-muted">
            {post.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-panel p-6">
            <p className="text-sm text-paper">
              Möchten Sie mehr erfahren oder haben Fragen zu diesem Thema?
            </p>
            <Link
              href="/kontakt"
              className="mt-4 inline-block rounded-full bg-accent px-6 py-3 text-sm font-semibold text-paper transition hover:opacity-90"
            >
              Kontakt aufnehmen
            </Link>
          </div>
        </article>
      </ScrollReveal>
    </div>
  );
}
