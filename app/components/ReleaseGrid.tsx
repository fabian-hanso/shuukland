import Image from "next/image";
import type { Release } from "../lib/content";
import { reveal } from "../lib/reveal";

function SpotifyIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.4-2.1-10.6-1.2a.75.75 0 1 1-.3-1.46c4.6-1 8.6-.6 11.7 1.4.35.2.46.67.25 1Zm1.47-3.27a.94.94 0 0 1-1.29.3c-3.2-2-8.1-2.55-11.9-1.4a.94.94 0 1 1-.54-1.8c4.3-1.3 9.7-.67 13.4 1.6.44.27.58.85.31 1.3Zm.13-3.4C15.3 8.4 8.9 8.2 5.2 9.3a1.13 1.13 0 1 1-.65-2.16c4.25-1.3 11.3-1.04 15.75 1.6a1.13 1.13 0 0 1-1.15 1.94Z" />
    </svg>
  );
}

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
            {r.spotify && (
              <span className="absolute bottom-3 right-3 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full bg-[#1ed760] text-ink opacity-0 shadow-lg transition-all group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                <svg viewBox="0 0 24 24" aria-hidden className="ml-0.5 h-5 w-5" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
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

export { SpotifyIcon };
