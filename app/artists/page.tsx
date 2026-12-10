import type { Metadata } from "next";
import Image from "next/image";
import { Arrow } from "../components/Arrow";
import { InstagramIcon, SpotifyIcon } from "../components/Icons";
import { SectionLabel } from "../components/SectionLabel";
import { artists, releasesFor, site } from "../lib/content";
import { delay, reveal } from "../lib/reveal";

export const metadata: Metadata = {
  title: "Artists",
  description: "Die Artists von Shuukland Records aus Stuttgart.",
};

export default function ArtistsPage() {
  return (
    <>
      <section className="pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="animate-fade-up" style={delay(50)}>
            <SectionLabel>Shuukland Records</SectionLabel>
          </div>
          <div className="flex flex-col gap-8 md:flex-row md:items-baseline-last md:justify-between">
            <h1 style={delay(150)} className="animate-fade-up font-display text-8xl font-bold uppercase leading-[0.8] md:text-[11rem]">
              The
              <br />
              <span className="text-bone/25">Artists</span>
            </h1>
            <p className="max-w-sm animate-fade-up text-mute" style={delay(300)}>
              Die Köpfe hinter den Releases auf Shuukland Records. Harte Kicks, große Hooks, volle Hallen.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 md:py-24">
        <ul className="mx-auto grid max-w-7xl gap-x-6 gap-y-16 px-5 md:grid-cols-2 md:px-8">
          {artists.map((artist, i) => {
            const own = releasesFor(artist);
            return (
              <li key={artist.slug} className="group" {...reveal(i * 120)}>
                <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                  <Image
                    src={artist.image}
                    alt={`Portrait von ${artist.name}`}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink from-5% via-ink/70 via-35% to-transparent to-65%" />
                  <span className="absolute left-5 top-5 font-mono text-xs text-bone/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="absolute inset-x-5 bottom-5">
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-shuuk">{artist.role}</p>
                    <h2 className="mt-2 font-display text-7xl font-bold uppercase leading-[0.85] md:text-8xl">
                      {artist.name}
                    </h2>
                  </div>
                </div>

                {own.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-mute">
                      Auf Shuukland Records
                    </p>
                    <ul className="border-t border-line">
                      {own.map((r) => (
                        <li key={r.title} className="border-b border-line">
                          <a
                            href={r.spotify}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-4 py-3 transition-colors hover:text-shuuk"
                          >
                            <span className="font-display text-2xl font-bold uppercase leading-none">{r.title}</span>
                            <span className="flex shrink-0 items-center gap-3 font-mono text-xs uppercase tracking-[0.15em] text-mute">
                              {r.type} · {r.year} <Arrow />
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap gap-3">
                  {artist.spotify && (
                    <a
                      href={artist.spotify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-bone/40 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:border-bone"
                    >
                      <SpotifyIcon className="h-4 w-4 text-[#1db954]" /> Spotify <Arrow />
                    </a>
                  )}
                  {artist.instagram && (
                    <a
                      href={artist.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-bone/40 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:border-bone"
                    >
                      <InstagramIcon className="h-4 w-4" /> Instagram <Arrow />
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-t border-line bg-shuuk py-20 text-ink md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:flex-row md:items-baseline-last md:justify-between md:px-8">
          <h2 className="font-display text-7xl font-bold uppercase leading-[0.8] md:text-9xl" {...reveal()}>
            Dein Name
            <br />
            hier?
          </h2>
          <div className="max-w-sm" {...reveal(120)}>
            <p className="text-lg text-ink/80">
              Wir suchen neue Stimmen. Schick uns deine Demo an {site.email}.
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Demo für Shuukland Records")}`}
              className="mt-6 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-display text-xl font-bold uppercase leading-none tracking-wide text-bone transition-colors hover:bg-bone hover:text-ink"
            >
              Demo einreichen <Arrow dir="right" className="text-base" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
