import { site } from "@/content/site";

export function Gallery() {
  return (
    <section className="border-t border-hairline px-6 py-28 lg:px-24 lg:py-40">
      <div className="mb-12 reveal">
        <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-soft/70">
          Stills
        </span>
        <h2 className="font-serif text-4xl text-ink">Gallery</h2>
      </div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {site.gallery.map((src, i) => (
          <div
            key={i}
            className="group relative aspect-square overflow-hidden bg-zinc-900 reveal"
          >
            <img
              src={src}
              alt={`Still ${i + 1}`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
