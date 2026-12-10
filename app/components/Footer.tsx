import Link from "next/link";
import { site } from "../lib/content";
import { reveal } from "../lib/reveal";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <p className="font-display text-[min(19vw,15rem)] font-bold uppercase leading-[0.75] text-coal select-none" aria-hidden="true" {...reveal()}>
          Shuukland
        </p>
        <div className="mt-10 flex flex-col gap-6 font-mono text-xs uppercase tracking-[0.2em] text-mute md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.company} · {site.city}</p>
          <ul className="flex flex-wrap gap-6">
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-shuuk">
                Instagram
              </a>
            </li>
            {site.spotify && (
              <li>
                <a href={site.spotify} target="_blank" rel="noopener noreferrer" className="hover:text-shuuk">
                  Spotify
                </a>
              </li>
            )}
            <li>
              <a href={site.shop} target="_blank" rel="noopener noreferrer" className="hover:text-shuuk">
                Shop
              </a>
            </li>
            <li>
              <Link href="/impressum" className="hover:text-bone">
                Impressum
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="hover:text-bone">
                Datenschutz
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
