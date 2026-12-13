export function SectionLabel({
  children,
  tone = "dark",
}: {
  children: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={`mb-6 font-mono text-xs uppercase tracking-[0.3em] ${tone === "dark" ? "text-mute" : "text-ink/50"}`}
    >
      {children}
    </p>
  );
}
