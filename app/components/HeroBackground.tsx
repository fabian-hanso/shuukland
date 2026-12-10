"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

type Props = {
  youtubeId: string;
  /** Startsekunde im Video */
  start?: number;
  /** Lokales Standbild, wird immer gezeigt (auch ohne Einwilligung) */
  poster: string;
  /** true = YouTube lädt erst nach Klick (DSGVO-Zwei-Klick-Lösung) */
  consentRequired: boolean;
};

const STORAGE_KEY = "shuukland:hero-video";
const EVENT = "shuukland:hero-video-change";

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

const noopSubscribe = () => () => {};

function readConsent() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

function setConsent(on: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function HeroBackground({ youtubeId, start = 0, poster, consentRequired }: Props) {
  // Auf dem Server immer "aus", damit kein YouTube-Request vor dem Klick passiert
  const consented = useSyncExternalStore(subscribe, readConsent, () => false);
  // iframe erst im Browser einfügen, damit onLoad sicher nach der Hydration feuert
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const playing = mounted && (!consentRequired || consented);
  // Erst einblenden, wenn das Video läuft: versteckt YouTubes Ladeanzeige und Titel-Overlay
  const [visible, setVisible] = useState(false);

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    playlist: youtubeId, // nötig, damit loop funktioniert
    controls: "0",
    disablekb: "1",
    playsinline: "1",
    rel: "0",
    iv_load_policy: "3",
    fs: "0",
    start: String(start),
  });

  return (
    <>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image src={poster} alt="" fill loading="eager" sizes="100vw" className="object-cover" />
        {playing && (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId}?${params}`}
            title="Hintergrundvideo"
            tabIndex={-1}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            onLoad={() => setTimeout(() => setVisible(true), 1800)}
            // 16:9 so skalieren, dass der Bereich immer gefüllt ist; Überstand versteckt YouTube-Einblendungen
            className={`absolute left-1/2 top-1/2 h-[max(56.25vw,100%)] w-[max(100vw,177.78dvh)] -translate-x-1/2 -translate-y-1/2 scale-[1.25] border-0 transition-opacity duration-1000 motion-reduce:hidden ${visible ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {/* Abdunkeln, damit Logo und Text lesbar bleiben */}
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
      </div>

      {consentRequired && (
        <div className="absolute bottom-20 right-5 z-10 flex max-w-[16rem] flex-col items-end gap-1.5 text-right md:right-8">
          <button
            type="button"
            onClick={() => setConsent(!consented)}
            aria-pressed={consented}
            className="inline-flex items-center gap-2 rounded-full border border-bone/30 bg-ink/60 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.2em] backdrop-blur transition-colors hover:border-bone"
          >
            <span aria-hidden className={consented ? "text-shuuk" : ""}>
              {consented ? "■" : "▶"}
            </span>
            {consented ? "Video aus" : "Video an"}
          </button>
          {!consented && (
            <p className="font-mono text-[0.6rem] leading-snug text-mute">
              Lädt Inhalte von YouTube (Google).{" "}
              <a href="/datenschutz" className="underline underline-offset-2 hover:text-bone">
                Datenschutz
              </a>
            </p>
          )}
        </div>
      )}
    </>
  );
}
