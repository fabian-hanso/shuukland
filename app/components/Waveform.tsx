// Dekorative Waveform für Hover-Effekte. Muss in einem Element mit `group` liegen:
// Die Balken pulsieren nur, solange die Gruppe gehovert ist.
// Höhen und Timings sind deterministisch (kein Math.random), damit Server und Client gleich rendern.

type Props = {
  seed?: number;
  bars?: number;
  className?: string;
};

function wave(i: number, seed: number) {
  // Überlagerte Sinuswellen ergeben ein natürlich wirkendes "Audio"-Profil zwischen 0.15 und 1
  const v =
    0.5 +
    0.3 * Math.sin(i * 0.45 + seed * 1.7) +
    0.2 * Math.sin(i * 1.3 + seed * 0.9) * Math.cos(i * 0.21 + seed);
  return Math.min(1, Math.max(0.15, v));
}

export function Waveform({ seed = 1, bars = 140, className = "" }: Props) {
  return (
    <div aria-hidden className={`pointer-events-none flex items-center gap-[2px] ${className}`}>
      {Array.from({ length: bars }, (_, i) => {
        const h = wave(i, seed);
        return (
          <span
            key={i}
            className="h-full flex-1 origin-center animate-wave rounded-full bg-current [animation-play-state:paused] group-hover:[animation-play-state:running]"
            style={{
              transform: `scaleY(${h * 0.6})`,
              ["--wave-h" as string]: h,
              animationDelay: `${-((i * 97 + seed * 131) % 900)}ms`,
              animationDuration: `${700 + ((i * 53 + seed * 71) % 500)}ms`,
            }}
          />
        );
      })}
    </div>
  );
}
