import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="flex flex-col items-center justify-between gap-6 border-t border-hairline bg-secondary px-6 py-12 md:flex-row lg:px-24">
      <span className="font-serif text-xl italic text-ink">
        {site.shortName}
      </span>
      <p className="font-mono text-xs text-ink-soft/60">
        © {new Date().getFullYear()} {site.name} Cinematography. All rights
        reserved.
      </p>
      <p className="font-mono text-xs text-ink-soft/60">Designed for the screen.</p>
    </footer>
  );
}
