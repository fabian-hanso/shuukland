"use client";

import { useState } from "react";
import { Arrow } from "./Arrow";
import { formCard, formField, formLabel, formSubmit } from "./formStyles";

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

  return (
    <form onSubmit={onSubmit} className={`flex flex-col gap-6 ${formCard}`}>
      <fieldset>
        <legend className={formLabel}>Worum geht&apos;s?</legend>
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
        <span className={formLabel}>Name *</span>
        <input name="name" required placeholder="Wie heißt du?" className={formField} autoComplete="name" />
      </label>

      <label className="block">
        <span className={formLabel}>Nachricht *</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Erzähl uns von deinem Projekt …"
          className={`${formField} resize-none`}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className={formSubmit}>
          Anfrage senden
          <Arrow dir="right" className="text-base transition-transform group-hover:translate-x-1" />
        </button>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">* Pflichtfeld</p>
      </div>
    </form>
  );
}
