"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

// Selbst gehostetes Hintergrundvideo: stumm, in Schleife, ohne Bedienelemente.
// - Das Standbild ist exakt das erste Bild des Clips (unoptimized: gleiche Pixel wie im Video). Sobald das
//   Video läuft, wird ohne Überblendung umgeschaltet. Eine Überblendung würde Standbild und bereits
//   laufendes Video kurz übereinanderlegen (Doppelbild).
// - Das <video> wird erst im Browser eingefügt: So ist `muted` sicher gesetzt, bevor Autoplay startet
//   (Voraussetzung für Autoplay auf iOS), und es gibt keine Hydration-Unterschiede.
// - Bei "Bewegung reduzieren" bleibt es beim Standbild.
export function HeroBackground({ src, poster }: { src: string; poster: string }) {
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [playing, setPlaying] = useState(false);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <Image src={poster} alt="" fill unoptimized loading="eager" fetchPriority="high" className="object-cover" />
      {mounted && (
        <video
          src={src}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="auto"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={`absolute inset-0 h-full w-full object-cover motion-reduce:hidden ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      {/* Abdunkeln, damit Logo und Text lesbar bleiben. Beim Laden erst nach kurzer Zeit (Hero-Intro). */}
      <div className="absolute inset-0 animate-hero-dim">
        <div className="absolute inset-0 bg-ink/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
      </div>
    </div>
  );
}
