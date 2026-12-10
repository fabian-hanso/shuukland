"use client";

import { useEffect } from "react";

// Scroll-Reveal für alle Elemente mit `data-reveal`.
// - Was beim Laden schon im Bild ist, wird sofort ohne Animation gezeigt (kein Flackern).
// - Alles andere gleitet beim Hineinscrollen ein (CSS in globals.css, Verzögerung per --reveal-delay).
// - Neue Elemente (z. B. nach Seitenwechsel) werden per MutationObserver erfasst und animiert.
// - Ohne JS oder bei "Bewegung reduzieren" bleibt alles normal sichtbar.
export function RevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealed = "in";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const inView = (el: Element) => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };

    const register = (el: HTMLElement, initial: boolean) => {
      if (el.dataset.revealed !== undefined) return;
      if (initial && inView(el)) {
        el.dataset.revealed = "";
        return;
      }
      io.observe(el);
    };

    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => register(el, true));
    document.documentElement.classList.add("reveal-ready");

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
