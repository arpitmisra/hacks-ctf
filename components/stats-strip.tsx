export function StatsStrip() {
  const stats = [
    { k: "4+", v: "Formats" },
    { k: "5+", v: "Workshops" },
    { k: "20+", v: "Speakers" },
    { k: "16+", v: "Talks" },
  ]
  return (
    <section className="section py-10 md:py-14 grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((s) => (
        <div
          key={s.v}
          className="text-center p-6 border-2 border-[color:var(--color-border)] rounded-xl bg-[color:var(--brand-bg)]"
          aria-label={`${s.k} ${s.v}`}
        >
          <div className="display text-4xl md:text-5xl text-[color:var(--brand-green)]">{s.k}</div>
          <div className="uppercase font-semibold tracking-wide">{s.v}</div>
        </div>
      ))}
    </section>
  )
}
