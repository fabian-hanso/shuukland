"use client";

import { useState } from "react";
import { Arrow } from "./Arrow";
import { formCard, formField, formLabel, formSubmit } from "./formStyles";

const MAX = 500;

// Öffnet das Mailprogramm mit vorausgefüllter Demo-Einsendung.
// Später durch einen echten Versand (Server Action + Mail-Dienst) ersetzen.
export function DemoForm({ email }: { email: string }) {
  const [length, setLength] = useState(0);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const name = get("name");
    const body = [`Name: ${name}`, `Kontakt: ${get("contact")}`, `Preview: ${get("preview")}`, "", get("message")].join(
      "\n",
    );
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(`[Demo] ${name}`)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className={`flex flex-col gap-6 ${formCard}`}>
      <label className="block">
        <span className={formLabel}>Link zur Preview *</span>
        <input
          name="preview"
          type="url"
          required
          inputMode="url"
          placeholder="https://soundcloud.com/…"
          className={formField}
        />
      </label>

      <div className="grid gap-6 md:grid-cols-2">
        <label className="block">
          <span className={formLabel}>Name / Artist-Name *</span>
          <input name="name" required placeholder="Wie heißt du?" autoComplete="name" className={formField} />
        </label>
        <label className="block">
          <span className={formLabel}>Kontakt *</span>
          <input name="contact" required placeholder="E-Mail, Telefon oder Instagram" className={formField} />
        </label>
      </div>

      <label className="block">
        <span className={`${formLabel} flex justify-between`}>
          <span>Kurz zu dir &amp; dem Track</span>
          <span aria-hidden className={length > MAX - 50 ? "text-shuuk" : ""}>
            {length}/{MAX}
          </span>
        </span>
        <textarea
          name="message"
          rows={5}
          maxLength={MAX}
          onChange={(e) => setLength(e.target.value.length)}
          placeholder="Genre, Release-Idee, was uns erwartet …"
          className={`${formField} resize-none`}
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className={formSubmit}>
          Demo senden
          <Arrow dir="right" className="text-base transition-transform group-hover:translate-x-1" />
        </button>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">* Pflichtfeld</p>
      </div>
    </form>
  );
}
