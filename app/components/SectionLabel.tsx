export function SectionLabel({
  no,
  children,
  tone = "dark",
}: {
  no?: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={`mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] ${
        tone === "dark" ? "text-mute" : "text-ink/50"
      }`}
    >
      {no && (
        <>
          <span className="text-shuuk">{no}</span>
          <span className={`h-px w-10 ${tone === "dark" ? "bg-line" : "bg-ink/20"}`} />
        </>
      )}
      {children}
    </p>
  );
}
