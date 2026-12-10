// Pfeil als SVG statt Unicode-Zeichen: Die Glyphen ↗ → ↓ sitzen je nach Schrift
// unterschiedlich hoch. Im Eltern-Element mit `inline-flex items-center` verwenden.
type Props = {
  dir?: "up-right" | "right" | "down";
  className?: string;
};

const paths = {
  "up-right": "M7 17 17 7M8 7h9v9",
  right: "M4 12h16m-6-6 6 6-6 6",
  down: "M12 4v16m-6-6 6 6 6-6",
};

export function Arrow({ dir = "up-right", className = "" }: Props) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      className={`h-[1em] w-[1em] shrink-0 ${className}`}
    >
      <path d={paths[dir]} />
    </svg>
  );
}
