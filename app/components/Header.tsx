"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "../lib/content";
import { Arrow } from "./Arrow";

const nav = [
  { href: "/#events", label: "Events" },
  { href: "/#records", label: "Records" },
  { href: "/artists", label: "Artists" },
  { href: "/#studio", label: "Studio" },
  { href: "/#kontakt", label: "Kontakt" },
];

const EASE = "cubic-bezier(0.65,0,0.25,1)";

const SECTIONS = ["events", "records", "studio", "kontakt"];

// Aktiver Menüpunkt: auf der Startseite die Sektion, die gerade das obere Drittel des Bildschirms
// erreicht hat (im Hero: keiner), auf Unterseiten die Route selbst.
function useActiveHref() {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setSection(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  if (pathname === "/") return section ? `/#${section}` : null;
  return nav.find((item) => item.href === pathname)?.href ?? null;
}

function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="transition-opacity hover:opacity-80">
      <Image src="/shuukland-logo.png" alt="Shuukland Records" width={994} height={311} loading="eager" className="h-8 w-auto" />
    </Link>
  );
}

function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      className="group relative -mr-2 h-11 w-11 cursor-pointer md:hidden"
      aria-label={open ? "Menü schließen" : "Menü öffnen"}
      aria-expanded={open}
      aria-controls="mobile-nav"
      onClick={onClick}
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
  );
}

// Aufbau wie in den anderen Projekten, das auf iOS Safari sauber funktioniert:
// - Header ist `sticky` (im Fluss), nicht `fixed`
// - Das mobile Menü ist eine eigene Glas-Ebene `fixed inset-0` neben dem Header
//   (innerhalb des Headers würde backdrop-blur `fixed` auf die Header-Höhe begrenzen).
// Der "wachsende Navbar"-Effekt entsteht per clip-path: Die Ebene hat oben dieselbe Leiste
// wie der Header und wird von Header-Höhe auf Vollbild aufgezogen.
export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveHref();
  const close = () => setOpen(false);

  // Bei offenem Menü: Seite nicht scrollen, Escape schließt, ab Tablet-Breite automatisch zu
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-ink/80 backdrop-blur-xl backdrop-saturate-150">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8">
          <Logo />

          <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.href === active ? "page" : undefined}
                className={`font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                  item.href === active ? "text-shuuk" : "text-mute hover:text-bone"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.tickets}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-shuuk px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink transition-colors duration-300 hover:bg-bone"
            >
              Tickets
            </a>
          </nav>

          <MenuButton open={open} onClick={() => setOpen(true)} />
        </div>
      </header>

      {/* Mobiles Menü: Vollbild-Ebene im Glas-Look, aufgezogen von der Header-Höhe nach unten */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Menü"
        inert={!open}
        className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink/80 backdrop-blur-xl backdrop-saturate-150 md:hidden"
        style={{
          clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 calc(100% - 4rem) 0)",
          visibility: open ? "visible" : "hidden",
          // Öffnen: sofort sichtbar, dann aufziehen. Schließen: erst Punkte ausblenden (150 ms),
          // dann zuziehen, danach unsichtbar.
          transition: open
            ? `clip-path 500ms ${EASE}, visibility 0s`
            : `clip-path 500ms ${EASE} 150ms, visibility 0s 650ms`,
        }}
      >
        <div className="box-content flex h-16 shrink-0 items-center justify-between border-b border-line/80 px-5">
          <Logo onClick={close} />
          <MenuButton open={open} onClick={close} />
        </div>

        <nav aria-label="Mobile Navigation" className="flex flex-1 flex-col px-5 pb-10 pt-8">
          <ul className="flex flex-1 flex-col justify-center">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${220 + i * 70}ms` : "0ms" }}
                className={`border-b border-line transition-[opacity,transform] last:border-b-0 ${
                  open ? "translate-y-0 opacity-100 duration-500" : "-translate-y-3 opacity-0 duration-150"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={item.href === active ? "page" : undefined}
                  className="group flex items-baseline justify-between py-4"
                >
                  <span
                    className={`font-display text-7xl font-bold uppercase leading-none transition-colors group-hover:text-shuuk ${
                      item.href === active ? "text-shuuk" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className={`font-mono text-xs ${item.href === active ? "text-shuuk" : "text-mute"}`}>0{i + 1}</span>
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
              className="inline-flex items-center gap-2 rounded-full bg-shuuk px-7 py-4 font-display text-2xl font-bold uppercase leading-none text-ink transition-colors duration-300 hover:bg-bone"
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
      </div>
    </>
  );
}
