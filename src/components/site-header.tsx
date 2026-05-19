"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/data/content";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-overlay/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="inline-flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="text-xl font-semibold tracking-tight text-ink">{site.name}</span>
          <span className="hidden text-sm text-muted md:inline">{site.tagline}</span>
        </Link>

        <button
          className="inline-flex items-center justify-center rounded-full border border-border px-4 py-2 text-sm font-medium text-ink md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label="Menü öffnen"
          type="button"
        >
          Menü
        </button>

        <nav id="main-nav" className="hidden items-center gap-2 md:flex" aria-label="Hauptnavigation">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  active ? "bg-sand text-ink" : "text-muted hover:bg-sand hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {open ? (
        <nav className="border-t border-border bg-overlay px-4 pb-5 pt-2 md:hidden" aria-label="Mobile Navigation">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                    active ? "bg-sand text-ink" : "text-muted hover:bg-sand hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
