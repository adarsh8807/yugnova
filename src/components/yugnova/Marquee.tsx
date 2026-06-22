const tech = ["React", "Next.js", "Node.js", "MongoDB", "AI", "Machine Learning", "Flutter", "AWS", "Docker", "Kubernetes", "TypeScript", "Python"];

export function Marquee() {
  const items = [...tech, ...tech];
  return (
    <section className="relative border-y border-[color:var(--border-soft)] py-8 overflow-hidden bg-[color:var(--surface)]">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((t, i) => (
          <div key={i} className="flex items-center gap-12 px-8">
            <span className="font-display text-4xl md:text-5xl font-bold text-[color:var(--text-soft)] hover:text-[color:var(--foreground)] transition-colors">
              {t}
            </span>
            <span className="h-2 w-2 rounded-full gradient-bg" />
          </div>
        ))}
      </div>
    </section>
  );
}
