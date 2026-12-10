import { Arrow } from "./components/Arrow";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "./components/ContactForm";
import { EventList } from "./components/EventList";
import { HeroBackground } from "./components/HeroBackground";
import { Marquee } from "./components/Marquee";
import { SectionLabel } from "./components/SectionLabel";
import { ReleaseGrid } from "./components/ReleaseGrid";
import { SpotifyIcon } from "./components/Icons";
import { Waveform } from "./components/Waveform";
import { events, gear, releases, services, site } from "./lib/content";
import { delay, reveal } from "./lib/reveal";

export default function Home() {
  const next = events.find((e) => !e.soldOut) ?? events[0];

  return (
    <>
      {/* HERO */}
      {/* min-h-svh statt dvh: bleibt beim Ein-/Ausklappen der Safari-Leiste gleich hoch,
          sonst springt alles darunter (z. B. der pinke Streifen) beim Scrollen. */}
      <section className="relative -mt-(--header-h) flex min-h-svh flex-col overflow-hidden pt-(--header-h)">
        <HeroBackground
          youtubeId={site.heroVideo.youtubeId}
          start={site.heroVideo.start}
          poster={site.heroVideo.poster}
          consentRequired={site.heroVideo.consentRequired}
        />

        {/* Hintergrund: Raster + Glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.15] [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[55%] h-[60vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-shuuk/20 blur-[120px] mix-blend-screen"
        />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 py-20 text-center md:px-8">
          <p className="mb-10 animate-fade-up font-mono text-xs uppercase tracking-[0.6em] text-mute md:text-sm" style={delay(100)}>
            S t u t t g a r t
          </p>
          <h1 className="w-full max-w-5xl animate-logo-in" style={delay(250)}>
            <Image
              src="/shuukland-logo.png"
              alt="Shuukland Records"
              width={994}
              height={311}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 1000px, 92vw"
              className="h-auto w-full drop-shadow-[0_0_40px_rgba(255,46,136,0.25)]"
            />
          </h1>
          <p className="mt-10 max-w-xl animate-fade-up text-balance text-lg text-bone/80 md:text-xl" style={delay(650)}>
            Events, Label und Studio unter einem Dach. Wir machen die Nächte und die Tracks dazu.
          </p>
          <div className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row" style={delay(800)}>
            <a
              href="#events"
              className="rounded-full bg-bone px-7 py-4 font-display text-xl font-bold uppercase leading-none tracking-wide text-ink transition-colors hover:bg-shuuk"
            >
              Nächste Events
            </a>
            <a
              href="#studio"
              className="rounded-full border border-bone/40 px-7 py-4 font-display text-xl font-bold uppercase leading-none tracking-wide transition-colors hover:border-bone"
            >
              Studio anfragen
            </a>
          </div>
        </div>

        {/* Next-up-Leiste */}
        {next && (
          <a
            href="#events"
            className="relative hidden items-center justify-center gap-3 border-t border-line bg-ink/60 md:flex px-5 py-4 font-mono text-xs uppercase tracking-[0.2em] backdrop-blur transition-colors hover:text-shuuk"
          >
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-shuuk" />
            Next up: {next.title} · {next.city}
            <Arrow dir="down" className="text-[1.1em]" />
          </a>
        )}
      </section>

      {/* TICKER */}
      {/* Rahmen schneidet die Ecken des gedrehten Streifens seitlich ab – sonst ist die Seite
          minimal breiter als der Bildschirm und lässt sich auf dem Handy seitlich verschieben. */}
      <div className="overflow-x-clip py-2">
        <Marquee
          items={["Techno", "Events", "Shuukland Records", "Recording", "Stuttgart", "Rave"]}
          className="-rotate-1 border-y border-ink bg-shuuk py-4 font-display text-4xl font-bold uppercase leading-none text-ink md:text-6xl"
        />
      </div>

      {/* EVENTS */}
      <section id="events" className="scroll-mt-(--header-h) py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-baseline-last md:justify-between">
            <div {...reveal()}>
              <SectionLabel no="01">Veranstaltungen</SectionLabel>
              <h2 className="font-display text-8xl font-bold uppercase leading-[0.8] md:text-[11rem]">
                Live
                <br />
                <span className="text-bone/25">Dates</span>
              </h2>
            </div>
            <p className="max-w-sm text-mute" {...reveal(120)}>
              Clubnächte, Label-Showcases und Open Airs. Tickets gibt es online. Spontane Ansagen kommen zuerst
              auf{" "}
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-bone underline decoration-shuuk underline-offset-4 hover:text-shuuk">
                Instagram
              </a>
              .
            </p>
          </div>

          <EventList events={events} />

          <div className="mt-10 flex flex-wrap gap-6 font-mono text-xs uppercase tracking-[0.2em]" {...reveal()}>
            <a href={site.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-shuuk">
              live.shuukland.de <Arrow />
            </a>
            <a href={site.tickets} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-mute hover:text-shuuk">
              Alle Tickets <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* RECORDS */}
      <section id="records" className="scroll-mt-(--header-h) border-t border-line bg-bone py-24 text-ink md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-baseline-last">
            <div {...reveal()}>
              <SectionLabel no="02" tone="light">
                Label
              </SectionLabel>
              <h2 className="font-display text-7xl font-bold uppercase leading-[0.8] sm:text-8xl md:text-[9rem]">
                Shuukland
                <br />
                Records
              </h2>
            </div>
            <div {...reveal(120)}>
              <p className="max-w-md text-lg text-ink/70">
                Unser Label für harte Kicks und große Hooks. Wir veröffentlichen, was in unseren Nächten
                funktioniert, und suchen immer nach neuen Stimmen.
              </p>
              <div className="mt-8 flex flex-wrap items-baseline gap-4">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent("Demo für Shuukland Records")}`}
                  className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 font-display text-xl font-bold uppercase leading-none tracking-wide text-bone transition-colors hover:bg-shuuk hover:text-ink"
                >
                  Demo einreichen <Arrow dir="right" className="text-base" />
                </a>
                <span className="font-mono text-xs text-ink/50">{site.email}</span>
              </div>
            </div>
          </div>

          <div className="mt-20 mb-8 flex flex-col gap-4 border-t-2 border-ink pt-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6" {...reveal()}>
            <h3 className="font-display text-4xl font-bold uppercase leading-none md:text-5xl">Latest Releases</h3>
            {site.spotify && (
              <a
                href={site.spotify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] hover:text-shuuk"
              >
                <SpotifyIcon className="h-4 w-4 text-[#1db954]" /> Alle auf Spotify <Arrow />
              </a>
            )}
          </div>

          <ReleaseGrid releases={releases.slice(0, 4)} />

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4" {...reveal()}>
          <Link
            href="/artists"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] underline decoration-shuuk decoration-2 underline-offset-4 hover:text-shuuk"
          >
            Unsere Artists <Arrow dir="right" />
          </Link>
          <a
            href={site.shop}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] underline decoration-shuuk decoration-2 underline-offset-4 hover:text-shuuk"
          >
            Vinyl, CDs &amp; Merch im Shop <Arrow />
          </a>
          </div>
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="scroll-mt-(--header-h) border-t border-line py-24 md:py-36">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div {...reveal()}>
            <SectionLabel no="03">Recording</SectionLabel>
          </div>
          <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-baseline-last md:justify-between">
            <h2 {...reveal()} className="font-display text-8xl font-bold uppercase leading-[0.8] md:text-[11rem]">
              The
              <br />
              <span className="text-bone/25">Studio</span>
            </h2>
            <p className="max-w-sm text-mute" {...reveal(120)}>
              Vom ersten Take bis zum fertigen Release – mit dem Sound, für den Shuukland Records steht.
            </p>
          </div>

          <ul className="border-t border-line">
            {services.map((s, i) => (
              <li
                key={s.no}
                {...reveal(i * 90)}
                className="group relative grid grid-cols-[3rem_1fr] items-baseline gap-x-4 gap-y-2 overflow-hidden border-b border-line py-6 transition-colors hover:bg-coal md:grid-cols-[9rem_1fr_1.2fr] md:px-4"
              >
                <Waveform
                  seed={i + 1}
                  className="absolute inset-x-0 inset-y-3 text-shuuk opacity-0 transition-opacity duration-500 group-hover:opacity-25"
                />
                <span className="relative font-mono text-xs text-mute transition-colors group-hover:text-shuuk">
                  {s.no}
                </span>
                <h3 className="relative font-display text-5xl font-bold uppercase leading-[0.9] transition-colors group-hover:text-shuuk md:text-6xl">
                  {s.title}
                </h3>
                <p className="relative col-start-2 text-mute transition-colors group-hover:text-bone md:col-start-auto">
                  {s.text}
                </p>
              </li>
            ))}
          </ul>

          {gear.length > 0 && (
            <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_2fr]" {...reveal()}>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-mute">Gear</p>
              <ul className="flex flex-wrap gap-2">
                {gear.map((g) => (
                  <li key={g} className="rounded-full border border-line px-4 py-2 text-sm text-bone/80">
                    {g}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center gap-6" {...reveal()}>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-3 rounded-full bg-bone px-7 py-4 font-display text-xl font-bold uppercase leading-none tracking-wide text-ink transition-colors hover:bg-shuuk"
            >
              Session anfragen <Arrow dir="right" className="text-base" />
            </a>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Termine nach Absprache</p>
          </div>
        </div>
      </section>

      {/* KONTAKT */}
      <section id="kontakt" className="scroll-mt-(--header-h) border-t border-line bg-coal py-24 md:py-36">
        <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-8 lg:grid-cols-2">
          <div {...reveal()}>
            <SectionLabel no="04">Kontakt</SectionLabel>
            <h2 className="font-display text-7xl font-bold uppercase leading-[0.8] md:text-9xl">
              Lass uns
              <br />
              zusammen
              <br />
              <span className="text-shuuk">laut</span> werden.
            </h2>
            <dl className="mt-12 space-y-6">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Demos &amp; Anfragen</dt>
                <dd>
                  <a href={`mailto:${site.email}`} className="text-xl hover:text-shuuk">
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Instagram</dt>
                <dd>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="text-xl hover:text-shuuk">
                    {site.instagramHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Base</dt>
                <dd className="text-xl">{site.company} · {site.city}</dd>
              </div>
            </dl>
          </div>
          <div {...reveal(150)}>
            <ContactForm email={site.email} />
          </div>
        </div>
      </section>
    </>
  );
}
