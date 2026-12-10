"use client";

import { useEffect } from "react";

const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

// Scroll-Reveal für alle Elemente mit `data-reveal`.
// - `html.reveal-ready` blendet sie per CSS aus (globals.css), nur wenn JS läuft.
// - Sichtbar gemacht wird über die Web Animations API statt über Attribute/Klassen: Das DOM, das React
//   rendert, bleibt unverändert. Sonst gibt es Hydration-Fehler, wenn der Observer schneller ist als React.
// - Was beim Laden schon im Bild ist, erscheint sofort (kein Flackern). Alles andere gleitet beim
//   Hineinscrollen ein, gestaffelt per CSS-Variable --reveal-delay.
// - Bei "Bewegung reduzieren" passiert nichts, alles bleibt normal sichtbar.
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();

    // Hält das Element dauerhaft sichtbar (überschreibt opacity: 0 aus dem CSS)
    const show = (el: HTMLElement) => el.animate({ opacity: [1, 1] }, { duration: 1, fill: "forwards" });

    const reveal = (el: HTMLElement) => {
      show(el);
      const delay = parseFloat(getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;
      // fill "backwards": hält den Startzustand während der Verzögerung, danach gelten wieder die
      // eigenen Styles (Hover-Transforms usw.)
      el.animate(
        { opacity: [0, 1], transform: ["translateY(24px)", "none"] },
        { duration: 900, delay, easing: EASE, fill: "backwards" },
      );
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          reveal(entry.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const register = (el: HTMLElement, initial: boolean) => {
      if (seen.has(el)) return;
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (initial && r.top < window.innerHeight && r.bottom > 0) show(el);
      else io.observe(el);
    };

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => register(el, true));
    document.documentElement.classList.add("reveal-ready");

    // Neue Elemente (z. B. nach Seitenwechsel) erfassen
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]")) register(node, false);
          node.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => register(el, false));
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
