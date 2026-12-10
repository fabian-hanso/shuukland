import Image from "next/image";
import Link from "next/link";
import { site } from "../lib/content";
import { InstagramIcon, SpotifyIcon } from "./Icons";

const socials = [
  { href: site.instagram, label: "Instagram", Icon: InstagramIcon },
  ...(site.spotify ? [{ href: site.spotify, label: "Spotify", Icon: SpotifyIcon }] : []),
];

export function Footer() {
  return (
    <footer className="footer-timeline border-t border-line">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          {/* Logo wächst beim Herunterscrollen dezent auf volle Größe (siehe .footer-grow) */}
          <div className="footer-grow">
            <Link href="/" aria-label="Shuukland – zur Startseite" className="block transition-opacity hover:opacity-80">
              <Image src="/shuukland-logo.png" alt="" width={994} height={311} className="h-10 w-auto" />
            </Link>
          </div>
          <ul className="flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 items-center gap-2.5 rounded-full border border-line pl-4 pr-5 font-mono text-xs uppercase tracking-[0.15em] text-bone/80 transition-colors hover:border-shuuk hover:text-shuuk"
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-8 font-mono text-xs uppercase tracking-[0.2em] text-mute md:flex-row md:items-center md:justify-between">
          <p>© 2026 {site.company} · {site.city}</p>
          <ul className="flex flex-wrap gap-6">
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
