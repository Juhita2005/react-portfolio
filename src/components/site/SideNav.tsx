import { site } from "@/content/site";

export function SideNav() {
  return (
    <nav className="fixed left-0 top-0 z-50 hidden h-full w-20 flex-col items-center justify-between border-r border-hairline bg-base py-12 lg:flex">
      <span className="origin-center -rotate-90 whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-ink-soft/60">
        {site.volume}
      </span>
      <div className="flex flex-col gap-8">
        {site.sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-label={s.label}
            className="font-mono text-xs tracking-tighter text-ink-soft transition-colors hover:text-gold"
          >
            {s.num}
          </a>
        ))}
      </div>
      <div className="h-12 w-px bg-hairline" />
    </nav>
  );
}

export function TopNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-hairline bg-base/60 px-6 py-4 backdrop-blur-md lg:hidden">
      <span className="font-serif text-xl italic text-ink">{site.shortName}</span>
      <div className="flex gap-5 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        {site.sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} className="hover:text-gold">
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
