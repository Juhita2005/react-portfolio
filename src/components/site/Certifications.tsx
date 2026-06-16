import { site } from "@/content/site";

export function Certifications() {
  return (
    <section className="section-light section-muted px-6 py-28 lg:px-24 lg:py-40">
      <div className="mb-12 reveal">
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-soft/70">
          Credentials
        </span>
        <h2 className="font-serif text-4xl text-ink">Certifications</h2>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {site.certifications.map((c) => (
          <div
            key={c.title}
            className="rounded-lg bg-card p-8 ring-1 ring-hairline transition-colors hover:ring-gold/40 reveal"
          >
            <span className="mb-4 block font-mono text-[10px] uppercase tracking-widest text-ink-soft/70">
              {c.kind}
            </span>
            <h4 className="mb-8 text-sm font-medium leading-relaxed text-ink">
              {c.title}
            </h4>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-gold hover:underline"
            >
              {c.cta} &rarr;
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
