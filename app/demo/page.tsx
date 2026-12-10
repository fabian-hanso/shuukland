import type { Metadata } from "next";
import { DemoForm } from "../components/DemoForm";
import { SectionLabel } from "../components/SectionLabel";
import { site } from "../lib/content";
import { delay, reveal } from "../lib/reveal";

export const metadata: Metadata = {
  title: "Demo einreichen",
  description: "Schick deine Demo an Shuukland Records aus Stuttgart.",
};

const steps = [
  { no: "01", title: "Preview-Link", text: "SoundCloud, Dropbox, Google Drive o. ä. Gern auch privat, Hauptsache abspielbar." },
  { no: "02", title: "Wer du bist", text: "Name oder Artist-Name und wie wir dich erreichen." },
  { no: "03", title: "Ein paar Worte", text: "Kurz zu dir und dem Track. Mehr braucht es nicht." },
];

export default function DemoPage() {
  return (
    <>
      <section className="pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="animate-fade-up" style={delay(50)}>
            <SectionLabel>Shuukland Records</SectionLabel>
          </div>
          <div className="flex flex-col gap-8 xl:flex-row xl:items-baseline-last xl:justify-between">
            <h1
              style={delay(150)}
              className="animate-fade-up font-display text-[min(17vw,11rem)] font-bold uppercase leading-[0.8]"
            >
              Demo
              <br />
              <span className="text-bone/25">Submission</span>
            </h1>
            <p className="max-w-sm animate-fade-up text-mute" style={delay(300)}>
              Du hast einen Track, der auf Shuukland Records gehört? Schick uns den Link, wir hören rein.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Infos */}
      <section className="border-t border-line py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <p className="mb-8 font-mono text-xs uppercase tracking-[0.2em] text-mute" {...reveal()}>
            Das brauchen wir
          </p>
          <ol className="grid gap-px border border-line bg-line md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.no} className="bg-ink p-6 md:p-8" {...reveal(i * 100)}>
                <span className="font-mono text-xs text-shuuk">{s.no}</span>
                <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.9]">{s.title}</h2>
                <p className="mt-3 text-mute">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 2. Formular */}
      <section id="formular" className="scroll-mt-(--header-h) border-t border-line py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div {...reveal()}>
            <h2 className="font-display text-6xl font-bold uppercase leading-[0.85] md:text-7xl">
              Deine
              <br />
              <span className="text-shuuk">Demo</span>
            </h2>
            <p className="mt-6 max-w-xs text-sm text-mute">
              Das Formular öffnet dein Mailprogramm mit einer fertigen Nachricht. Alternativ direkt an{" "}
              <a href={`mailto:${site.email}`} className="text-bone underline decoration-shuuk underline-offset-4 hover:text-shuuk">
                {site.email}
              </a>
              .
            </p>
          </div>

          <div {...reveal(150)}>
            <DemoForm email={site.email} />
          </div>
        </div>
      </section>
    </>
  );
}
