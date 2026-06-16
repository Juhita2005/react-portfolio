import { useState } from "react";
import { site, type Work } from "@/content/site";

export function Works() {
  const [open, setOpen] = useState<Work | null>(null);

  return (
    <section id="works" className="px-6 py-28 lg:px-24 lg:py-40">
      <div className="mb-16 flex items-end justify-between">
        <div className="reveal">
          <span className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-soft/70">
            Index
          </span>
          <h2 className="font-serif text-5xl text-ink">Selected Projects</h2>
        </div>
        <p className="font-mono text-xs text-ink-soft/70">2021 — 2024</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {site.works.map((w) => (
          <button
            key={w.title}
            onClick={() => setOpen(w)}
            className={`group cursor-pointer text-left reveal ${w.span}`}
          >
            <div className="relative overflow-hidden rounded-md">
              <img
                src={w.image}
                alt={w.title}
                loading="lazy"
                className={`w-full ${w.aspect} object-cover ring-1 ring-hairline transition-transform duration-700 group-hover:scale-[1.03]`}
              />
              {w.badge && (
                <div className="absolute right-4 top-4 rounded-full border border-white/10 bg-base/80 px-3 py-1 font-mono text-[10px] backdrop-blur-sm">
                  {w.badge}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            <div className="mt-6 flex items-start justify-between">
              <div>
                <h3 className="mb-1 text-xl font-medium text-ink">{w.title}</h3>
                <p className="font-mono text-sm text-ink-soft/70">{w.meta}</p>
              </div>
              <span className="font-serif text-2xl italic text-ink-soft/40">
                {w.year}
              </span>
            </div>
          </button>
        ))}
      </div>

      {open && <WorkModal work={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

function WorkModal({ work, onClose }: { work: Work; onClose: () => void }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-base/90 p-4 backdrop-blur-md duration-300 animate-in fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute -top-10 right-0 font-mono text-xs uppercase tracking-widest text-ink-soft hover:text-gold"
        >
          Close ✕
        </button>
        <div className="aspect-video w-full overflow-hidden rounded-md bg-black ring-1 ring-hairline">
          <iframe
            src={work.videoEmbed}
            title={work.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
        <div className="mt-6 flex items-end justify-between">
          <div>
            <h3 className="font-serif text-3xl italic text-ink">{work.title}</h3>
            <p className="mt-1 font-mono text-xs uppercase tracking-widest text-ink-soft/70">
              {work.meta}
            </p>
          </div>
          <a
            href={work.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-widest text-gold hover:underline"
          >
            Open external ↗
          </a>
        </div>
      </div>
    </div>
  );
}
