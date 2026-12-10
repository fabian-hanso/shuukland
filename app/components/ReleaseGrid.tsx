import Image from "next/image";
import type { Release } from "../lib/content";
import { reveal } from "../lib/reveal";
import { SpotifyIcon } from "./Icons";

// Ersatz-Cover, solange kein echtes Cover hinterlegt ist
function FallbackCover({ release, index }: { release: Release; index: number }) {
  const tones = ["bg-ink text-bone", "bg-shuuk text-ink", "bg-coal text-bone", "bg-bone text-ink ring-1 ring-inset ring-ink/15"];
  return (
    <div className={`flex h-full w-full flex-col justify-between p-5 ${tones[index % tones.length]}`}>
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] opacity-60">Shuukland Records</span>
      <span className="font-display text-3xl font-bold uppercase leading-[0.85] sm:text-4xl xl:text-5xl">{release.title}</span>
    </div>
  );
}

export function ReleaseGrid({ releases }: { releases: Release[] }) {
  return (
    <ul
      className={`grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 ${releases.length === 3 ? "md:grid-cols-3" : "lg:grid-cols-4"}`}
    >
      {releases.map((r, i) => {
        const cover = (
          <div className="relative aspect-square overflow-hidden">
            {r.cover ? (
              <Image
                src={r.cover}
                alt={`Cover: ${r.artist} – ${r.title}`}
                fill
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <FallbackCover release={r} index={i} />
            )}
            {/* Hover: pinkes Overlay, mittig der Play-Button */}
            {r.spotify && (
              <span className="absolute inset-0 flex items-center justify-center bg-shuuk/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="flex h-16 w-16 scale-90 items-center justify-center rounded-full bg-ink text-bone shadow-lg transition-transform duration-300 group-hover:scale-100 group-focus-visible:scale-100">
                  <svg viewBox="0 0 24 24" aria-hidden className="ml-1 h-7 w-7" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            )}
          </div>
        );

        const meta = (
          <div className="mt-4">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.25em] text-ink/50">
              {r.type} · {r.year}
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase leading-[0.9] transition-colors group-hover:text-shuuk">
              {r.title}
            </h3>
            <p className="text-sm text-ink/60">{r.artist}</p>
            {r.spotify ? (
              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink/70">
                <SpotifyIcon className="h-3.5 w-3.5 text-[#1db954]" /> Auf Spotify hören
              </p>
            ) : (
              <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-ink/40">Bald verfügbar</p>
            )}
          </div>
        );

        return (
          <li key={`${r.artist}-${r.title}-${i}`} {...reveal(i * 110)}>
            {r.spotify ? (
              <a href={r.spotify} target="_blank" rel="noopener noreferrer" className="group block outline-none">
                {cover}
                {meta}
                <span className="sr-only">(öffnet Spotify)</span>
              </a>
            ) : (
              <div className="group">
                {cover}
                {meta}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

