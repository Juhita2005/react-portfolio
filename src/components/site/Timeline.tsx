import { site } from "@/content/site";

export function Timeline() {
  return (
    <section
      id="timeline"
      className="border-y border-hairline bg-secondary px-6 py-28 lg:px-24 lg:py-40"
    >
      <div className="max-w-4xl">
        <h2 className="mb-16 font-serif text-4xl text-ink reveal">
          Experience &amp; Formation
        </h2>

        <div>
          {site.experience.map((e) => (
            <div
              key={e.role + e.period}
              className="grid grid-cols-1 gap-2 border-t border-hairline py-8 md:grid-cols-4 reveal"
            >
              <span className="font-mono text-xs text-ink-soft/70">
                {e.period}
              </span>
              <div className="md:col-span-2">
                <h4 className="mb-1 text-lg text-ink">{e.role}</h4>
                <p className="text-sm text-ink-soft/70">{e.org}</p>
              </div>
              <div className="hidden md:block md:text-right">
                {e.active && (
                  <span className="rounded-full border border-gold/30 px-2.5 py-1 font-mono text-xs text-gold">
                    Active
                  </span>
                )}
              </div>
            </div>
          ))}

          {site.education.map((ed) => (
            <div
              key={ed.degree}
              className="grid grid-cols-1 gap-2 border-t border-hairline py-8 md:grid-cols-4 reveal"
            >
              <span className="font-mono text-xs uppercase tracking-tighter text-gold">
                {ed.label}
              </span>
              <div className="md:col-span-2">
                <h4 className="mb-1 text-lg text-ink">{ed.degree}</h4>
                <p className="text-sm text-ink-soft/70">{ed.org}</p>
              </div>
              <div className="hidden md:block md:text-right">
                <span className="font-mono text-xs text-ink-soft/70">
                  {ed.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
