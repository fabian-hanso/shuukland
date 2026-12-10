import { Arrow } from "./Arrow";
import type { EventItem } from "../lib/content";
import { reveal } from "../lib/reveal";

const day = new Intl.DateTimeFormat("de-DE", { day: "2-digit", timeZone: "Europe/Berlin" });
const month = new Intl.DateTimeFormat("de-DE", { month: "short", timeZone: "Europe/Berlin" });
const weekday = new Intl.DateTimeFormat("de-DE", { weekday: "short", timeZone: "Europe/Berlin" });
const year = new Intl.DateTimeFormat("de-DE", { year: "numeric", timeZone: "Europe/Berlin" });

function parts(iso: string) {
  // Feste Uhrzeit, damit das Datum in jeder Zeitzone gleich bleibt
  const d = new Date(`${iso}T12:00:00Z`);
  return {
    day: day.format(d),
    month: month.format(d).replace(".", ""),
    weekday: weekday.format(d).replace(".", ""),
    year: year.format(d),
  };
}

export function EventList({ events }: { events: EventItem[] }) {
  return (
    <ul className="border-t border-line">
      {events.map((ev, i) => {
        const p = parts(ev.date);
        return (
          <li
            key={`${ev.date}-${ev.title}`}
            {...reveal(i * 90)}
            className="group relative grid grid-cols-[4.5rem_1fr] items-center gap-x-4 gap-y-3 border-b border-line py-6 transition-colors hover:bg-coal md:grid-cols-[9rem_1fr_auto] md:px-4"
          >
            <time dateTime={ev.date} className="row-span-2 flex flex-col md:row-span-1">
              <span className="font-display text-6xl font-bold leading-[0.8] md:text-7xl">{p.day}</span>
              <span className="mt-1 font-mono text-[0.65rem] uppercase leading-snug tracking-[0.15em] text-mute md:text-xs">
                {p.weekday} · {p.month}<br />{p.year}
              </span>
            </time>

            <div className="min-w-0">
              <p className="mb-1 font-mono text-[0.7rem] uppercase tracking-[0.25em] text-shuuk">
                {ev.tag}
              </p>
              <h3 className="font-display text-3xl font-bold uppercase leading-[0.9] break-words transition-colors group-hover:text-shuuk md:text-5xl">
                {ev.title}
              </h3>
              <p className="mt-1 text-sm text-mute">
                {ev.venue} · {ev.city}
              </p>
            </div>

            <div className="col-start-2 md:col-start-auto">
              {ev.soldOut ? (
                <span className="inline-block rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-mute line-through">
                  Sold out
                </span>
              ) : ev.ticketUrl ? (
                <a
                  href={ev.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-bone px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.15em] transition-colors hover:border-shuuk hover:bg-shuuk hover:text-ink"
                >
                  Tickets <Arrow />
                </a>
              ) : (
                <span className="inline-block rounded-full border border-dashed border-line px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] text-mute">
                  Tickets bald
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
