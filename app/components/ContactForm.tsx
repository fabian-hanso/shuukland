"use client";

import { Arrow } from "./Arrow";
import { useState } from "react";

const topics = ["Studio-Session", "Mixing / Mastering", "Booking", "Event-Kooperation", "Sonstiges"];

// Öffnet das Mailprogramm mit vorausgefüllter Nachricht.
// Später durch einen echten Versand (Server Action + Mail-Dienst) ersetzen.
export function ContactForm({ email }: { email: string }) {
  const [topic, setTopic] = useState(topics[0]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `[Shuukland] ${topic}${name ? ` – ${name}` : ""}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  }

  const field =
    "w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-mute/60 focus:border-shuuk";

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <fieldset>
        <legend className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">Worum geht&apos;s?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="topic"
                value={t}
                checked={topic === t}
                onChange={() => setTopic(t)}
                className="peer sr-only"
              />
              <span className="inline-block rounded-full border border-line px-4 py-2 text-sm transition-colors peer-checked:border-shuuk peer-checked:bg-shuuk peer-checked:text-ink peer-focus-visible:ring-2 peer-focus-visible:ring-acid hover:border-bone">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="sr-only">Name</span>
        <input name="name" required placeholder="Dein Name" className={field} autoComplete="name" />
      </label>

      <label className="block">
        <span className="sr-only">Nachricht</span>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="Erzähl uns von deinem Projekt …"
          className={`${field} resize-none`}
        />
      </label>

      <button
        type="submit"
        className="group inline-flex items-center justify-between gap-4 self-start rounded-full bg-bone px-7 py-4 font-display text-xl font-bold uppercase leading-none tracking-wide text-ink transition-colors hover:bg-shuuk"
      >
        Anfrage senden
        <Arrow dir="right" className="text-base transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
