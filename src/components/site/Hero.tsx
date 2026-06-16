import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative flex h-screen min-h-[640px] flex-col justify-center overflow-hidden px-6 pt-24 lg:px-24 lg:pt-0">
      <div className="absolute inset-0 z-0">
        {site.hero.videoUrl ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={site.hero.image}
            className="h-full w-full object-cover opacity-50 grayscale"
          >
            <source src={site.hero.videoUrl} type="video/mp4" />
          </video>
        ) : (
          <img
            src={site.hero.image}
            alt=""
            className="h-full w-full object-cover opacity-50 grayscale"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/30 to-base/40" />
      </div>

      <div className="relative z-10 reveal">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-gold">
          {site.title}
        </p>
        <h1 className="mb-8 text-balance font-serif text-6xl italic leading-none text-ink md:text-8xl lg:text-9xl">
          {site.name}
        </h1>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={site.reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-gold px-6 py-2.5 text-sm font-medium text-base ring-1 ring-gold-soft transition-transform hover:scale-[1.02] active:scale-95"
          >
            Play Showreel
          </a>
          <span className="font-mono text-xs text-ink-soft">
            Runtime {site.reelRuntime}
          </span>
        </div>
      </div>

      <div className="absolute bottom-12 right-6 z-10 hidden items-center gap-4 lg:right-24 lg:flex">
        <div className="text-right">
          <p className="font-mono text-xs text-ink-soft/70">Latest Project</p>
          <p className="text-sm text-ink">
            {site.latestProject.name} ({site.latestProject.year})
          </p>
        </div>
        <div className="h-px w-12 bg-hairline" />
      </div>
    </section>
  );
}
