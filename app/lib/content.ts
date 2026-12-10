// Zentrale Inhalte der Seite.
// Alles mit PLATZHALTER markierte muss vor dem Livegang durch echte Daten ersetzt werden.

export const site = {
  name: "Shuukland",
  company: "SHUUKLAND GmbH",
  claim: "Events & Records aus Stuttgart",
  instagram: "https://www.instagram.com/shuukland/",
  instagramHandle: "@shuukland",
  shop: "https://www.leshuuk.de/",
  live: "https://live.shuukland.de",
  // Hintergrund im Hero: offizielles Video "Nur Für Dich feat. Kontra K" vom YouTube-Kanal von le Shuuk.
  // consentRequired: false = Video startet sofort (YouTube/Google wird beim Seitenaufruf geladen;
  // muss in der Datenschutzerklärung stehen). true = Zwei-Klick-Lösung mit Button "Video an".
  heroVideo: {
    youtubeId: "imX_GI2QNJM",
    start: 0,
    poster: "/video/hero-poster.jpg",
    consentRequired: false,
  },
  // Spotify-Profil von le Shuuk; durch eine Label-Playlist ersetzen, falls es eine gibt
  spotify: "https://open.spotify.com/artist/7bH17jyjkwMPMh9AS8EH0u",
  tickets: "https://leshuuk.ticket.io/",
  // Laut Instagram-Bio; ggf. eigene Adresse für Studio-/Booking-Anfragen ergänzen
  email: "demo@shuukland.de",
  city: "Stuttgart",
};

export type EventItem = {
  date: string; // ISO, z. B. "2027-01-17"
  title: string;
  venue: string;
  city: string;
  tag: string;
  ticketUrl?: string;
  soldOut?: boolean;
};

// PLATZHALTER: echte Termine eintragen. Reihenfolge = Anzeige-Reihenfolge.
export const events: EventItem[] = [
  {
    date: "2027-01-23",
    title: "Shuukland Night Vol. 01",
    venue: "Venue TBA",
    city: "Stuttgart",
    tag: "Techno",
    ticketUrl: "https://leshuuk.ticket.io/",
  },
  {
    date: "2027-02-20",
    title: "Klassentreffen Tour 26",
    venue: "Venue TBA",
    city: "Stuttgart",
    tag: "Tour",
    ticketUrl: "https://leshuuk.ticket.io/",
  },
  {
    date: "2027-03-13",
    title: "Shuukland Records Showcase",
    venue: "Venue TBA",
    city: "Stuttgart",
    tag: "Label Night",
  },
  {
    date: "2027-04-10",
    title: "Open Air Warm-up",
    venue: "Location TBA",
    city: "Region Stuttgart",
    tag: "Open Air",
    soldOut: true,
  },
];

// PLATZHALTER – bitte prüfen: Welche Leistungen bietet das Studio wirklich an?
// Texte bewusst ohne Ausstattungs- oder Preisangaben, bis die Fakten bestätigt sind.
export const services = [
  {
    no: "01",
    title: "Recording",
    text: "Vocals und Instrumente aufnehmen – für Tracks, Features und Releases.",
  },
  {
    no: "02",
    title: "Mixing",
    text: "Druckvoller, clubtauglicher Mix aus deinen Stems.",
  },
  {
    no: "03",
    title: "Mastering",
    text: "Release-fertig für Club-Anlage und Streaming.",
  },
  {
    no: "04",
    title: "Production",
    text: "Von der Idee zum fertigen Track: Arrangement, Sounddesign, Co-Writing.",
  },
];

// Echtes Studio-Equipment eintragen. Solange die Liste leer ist, wird der Gear-Block nicht angezeigt.
export const gear: string[] = [];

export type Release = {
  artist: string;
  title: string;
  type: "Single" | "EP" | "Album";
  year: string;
  /** Spotify-Link, z. B. https://open.spotify.com/album/… (Teilen → Link kopieren) */
  spotify?: string;
  /** Cover-Bild in public/releases/, z. B. "/releases/20-jahre.jpg" */
  cover?: string;
};

// Neueste zuerst. Die ersten vier werden als "Latest Releases" gezeigt.
// Cover liegen in public/releases/ (von Spotify übernommen).
export const releases: Release[] = [
  {
    artist: "le Shuuk",
    title: "One More Round",
    type: "Single",
    year: "2026",
    spotify: "https://open.spotify.com/album/7jaHPd9SWCtgNhYLocDwQ2",
    cover: "/releases/one-more-round.jpg",
  },
  {
    artist: "Steve Modana",
    title: "High On A Melody (Le Shuuk Remix)",
    type: "Single",
    year: "2026",
    spotify: "https://open.spotify.com/album/0OCOUjyoJzL0CVE4PfvG61",
    cover: "/releases/high-on-a-melody.jpg",
  },
  {
    artist: "le Shuuk",
    title: "20 Jahre",
    type: "Album",
    year: "2025",
    spotify: "https://open.spotify.com/album/5NWuSARy4hZVNsTaeoPqfN",
    cover: "/releases/20-jahre.jpg",
  },
];

export type Artist = {
  slug: string;
  name: string;
  /** Alternative Schreibweisen, unter denen der Artist in `releases` geführt wird */
  aliases?: string[];
  role: string;
  image: string;
  spotify?: string;
  instagram?: string;
};

// Artists mit Releases auf Shuukland Records (laut Spotify-Copyright "SHUUKLAND RECORDS").
// Bilder: Spotify-Profilbilder – vor dem Livegang durch freigegebene Pressefotos ersetzen.
export const artists: Artist[] = [
  {
    slug: "le-shuuk",
    name: "Le Shuuk",
    role: "DJ & Producer",
    image: "/artists/le-shuuk.jpg",
    spotify: "https://open.spotify.com/artist/7bH17jyjkwMPMh9AS8EH0u",
    instagram: "https://www.instagram.com/leshuuk/",
  },
  {
    slug: "steve-modana",
    name: "Steve Modana",
    role: "DJ & Producer",
    image: "/artists/steve-modana.jpg",
    spotify: "https://open.spotify.com/artist/2RibwN2CQvXRHdfxap3KWh",
  },
];

/** Releases eines Artists: als Hauptartist oder namentlich im Titel (z. B. Remix) */
export function releasesFor(artist: Artist) {
  const names = [artist.name, ...(artist.aliases ?? [])].map((n) => n.toLowerCase());
  return releases.filter(
    (r) => names.includes(r.artist.toLowerCase()) || names.some((n) => r.title.toLowerCase().includes(n)),
  );
}
