import { site } from "@/content/site";

export function About() {
  return (
    <section
      id="about"
      className="section-light-warm section-muted-warm border-y border-hairline px-6 py-28 lg:px-24 lg:py-40"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 reveal">
          <img
            src={site.about.portrait}
            alt={`Portrait of ${site.name}`}
            className="aspect-[4/5] w-full rounded-md object-cover ring-1 ring-hairline"
            loading="lazy"
          />
        </div>
        <div className="lg:col-span-7 reveal">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-gold">
            {site.about.label}
          </span>
          <h2 className="mb-8 text-balance font-serif text-4xl leading-tight text-ink md:text-5xl">
            {site.about.headline}
          </h2>
          <p className="max-w-[48ch] text-pretty text-lg leading-relaxed text-ink-soft">
            {site.about.body}
          </p>
        </div>
      </div>
    </section>
  );
}
