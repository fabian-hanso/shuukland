import type { CSSProperties } from "react";

/** Props für ein Scroll-Reveal-Element (siehe RevealObserver). `delay` in ms für gestaffelte Listen. */
export function reveal(delay = 0) {
  return {
    "data-reveal": "",
    style: delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined,
  };
}

/** Verzögerung für Hero-Einblendungen beim Laden. */
export function delay(ms: number): CSSProperties {
  return { animationDelay: `${ms}ms` };
}
