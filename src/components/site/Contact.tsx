import { useState } from "react";
import { site } from "@/content/site";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="section-light section-muted px-6 py-28 lg:px-24 lg:py-40">
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <div className="reveal">
          <h2 className="mb-8 font-serif text-5xl italic text-ink md:text-6xl">
            Let's talk light.
          </h2>
          <div className="space-y-4">
            <p className="font-mono text-sm text-ink-soft">{site.studio}</p>
            <a
              href={`mailto:${site.email}`}
              className="block font-mono text-sm text-ink-soft hover:text-gold"
            >
              {site.email}
            </a>
            <div className="mt-12 flex flex-wrap gap-6">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-widest text-ink-soft hover:text-gold"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <a
              href={site.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-3 text-sm font-medium text-ink"
            >
              <span className="h-px w-8 bg-gold transition-all group-hover:w-14" />
              Download CV
            </a>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-8 reveal"
        >
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field label="Full Name" name="name" placeholder="James Coen" />
            <Field label="Subject" name="subject" placeholder="New production" />
          </div>
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="you@studio.com"
          />
          <div className="border-b border-hairline pb-2">
            <label className="mb-2 block font-mono text-[10px] uppercase text-ink-soft/60">
              Message
            </label>
            <textarea
              required
              rows={4}
              placeholder="Describe the vision..."
              className="w-full resize-none bg-transparent text-ink outline-none placeholder:text-ink-soft/30"
            />
          </div>
          <button
            type="submit"
            className="w-full border border-hairline py-4 text-sm font-medium transition-colors hover:bg-ink hover:text-base"
          >
            {sent ? "Message sent ✓" : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="border-b border-hairline pb-2">
      <label
        htmlFor={name}
        className="mb-2 block font-mono text-[10px] uppercase text-ink-soft/60"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        placeholder={placeholder}
        className="w-full bg-transparent text-ink outline-none placeholder:text-ink-soft/30"
      />
    </div>
  );
}
