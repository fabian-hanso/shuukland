"use client";

import { Arrow } from "./Arrow";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "../lib/content";

const nav = [
  { href: "/#events", label: "Events" },
  { href: "/#records", label: "Records" },
  { href: "/artists", label: "Artists" },
  { href: "/#studio", label: "Studio" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  // Bei offenem Menü: Seite nicht scrollen, Escape schließt, ab Tablet-Breite automatisch zu
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    root.style.overscrollBehavior = "none";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = prev;
      root.style.overscrollBehavior = "";
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <>
      <header
        // Die Navbar selbst wächst beim Öffnen auf Bildschirmhöhe (nur mobil). Beim Schließen
        // blenden erst die Menüpunkte aus, dann fährt sie zusammen (delay).
        //
        // iOS Safari 26 färbt Statusleiste/Toolbar mit der Hintergrundfarbe fixierter Elemente am
        // Bildschirmrand – aber nur bei deckender Farbe. Auf Touch-Geräten ist der Header daher
        // deckend; Glas-Optik nur bei Maus/Trackpad (pointer-fine).
        className={`fixed inset-x-0 top-0 z-50 overflow-hidden border-b border-line/80 bg-ink pt-[env(safe-area-inset-top)] transition-[height] duration-500 ease-[cubic-bezier(0.65,0,0.25,1)] pointer-fine:bg-ink/70 pointer-fine:backdrop-blur-xl pointer-fine:backdrop-saturate-150 md:h-(--header-h) ${
          open ? "h-lvh delay-0" : "h-(--header-h) delay-150"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] md:pl-[max(2rem,env(safe-area-inset-left))] md:pr-[max(2rem,env(safe-area-inset-right))]">
          <Link href="/" onClick={() => setOpen(false)} className="transition-opacity hover:opacity-80">
            <Image
              src="/shuukland-logo.png"
              alt="Shuukland Records"
              width={994}
              height={311}
              loading="eager"
              className="h-8 w-auto"
            />
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-mono text-xs uppercase tracking-[0.2em] text-mute transition-colors hover:text-bone"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.tickets}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-shuuk px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink transition-transform hover:-translate-y-0.5"
            >
              Tickets
            </a>
          </nav>

          <button
            type="button"
            className="group relative -mr-2 h-11 w-11 cursor-pointer md:hidden"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute left-2.5 right-2.5 top-[17px] h-0.5 bg-bone transition-transform duration-300 group-hover:bg-shuuk ${
                open ? "translate-y-[4px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-2.5 right-2.5 top-[25px] h-0.5 bg-bone transition-transform duration-300 group-hover:bg-shuuk ${
                open ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
        {/* Mobiles Menü: steckt in der Navbar und wird freigelegt, wenn sie nach unten wächst */}
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          inert={!open}
          // Feste Höhe: der Inhalt steht still und wird von der wachsenden Navbar freigelegt
          className="flex h-[calc(100dvh-var(--header-h))] flex-col px-5 pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-8 md:hidden"
        >
          <ul className="flex flex-1 flex-col justify-center">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${220 + i * 70}ms` : "0ms" }}
                className={`border-b border-line transition-[opacity,transform] first:border-t ${
                  open ? "translate-y-0 opacity-100 duration-500" : "-translate-y-3 opacity-0 duration-150"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between py-4"
                >
                  <span className="font-display text-7xl font-bold uppercase leading-none transition-colors group-hover:text-shuuk">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-mute">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div
            style={{ transitionDelay: open ? "520ms" : "0ms" }}
            className={`flex items-center justify-between gap-4 transition-opacity ${
              open ? "opacity-100 duration-500" : "opacity-0 duration-150"
            }`}
          >
            <a
              href={site.tickets}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-shuuk px-7 py-4 font-display text-2xl font-bold uppercase leading-none text-ink"
            >
              Tickets <Arrow className="text-lg" />
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.2em] text-mute hover:text-bone"
            >
              {site.instagramHandle}
            </a>
          </div>
        </nav>
      </header>

      {/* Deckender Streifen am unteren Rand, nur bei offenem Menü: Safari übernimmt seine Farbe
          für die untere Toolbar, sodass dort kein Seiteninhalt durchscheint. Liegt unter dem Header. */}
      {open && (
        <div aria-hidden className="fixed inset-x-0 bottom-0 z-40 h-[calc(6rem+env(safe-area-inset-bottom))] bg-ink md:hidden" />
      )}
    </>
  );
}
