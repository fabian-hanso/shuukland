export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-36 md:px-8">
      <h1 className="mb-12 font-display text-7xl font-bold uppercase leading-[0.85] md:text-9xl">{title}</h1>
      <div className="space-y-6 leading-relaxed text-bone/80 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:leading-none [&_h2]:font-bold [&_h2]:uppercase [&_h2]:text-bone">
        {children}
      </div>
    </article>
  );
}
