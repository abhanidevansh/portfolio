import LayerDivider from "./LayerDivider";

export default function Contact() {
  return (
    <section id="contact" className="max-w-content mx-auto px-6 py-16 md:py-24">
      <p className="eyebrow mb-2">contact</p>
      <LayerDivider />
      <div className="mt-6 grid md:grid-cols-[1.1fr,0.9fr] gap-10 items-start">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-snug">
            Have a project in mind?
            <br />
            Let's build it, layer by layer.
          </h2>
          <p className="mt-4 text-muted leading-relaxed max-w-md">
            Whether it's a full application or one stubborn bug, I'm happy to
            take a look. The fastest way to reach me is email or Fiverr.
          </p>
        </div>

        <div className="rounded-xl border border-line bg-white/50 p-6 space-y-4">
          <a
            href="mailto:abhanidevansh@gmail.com"
            className="focus-ring flex items-center justify-between rounded-md border border-line px-4 py-3 hover:border-teal transition-colors"
          >
            <span className="text-sm font-medium text-ink">Email</span>
            <span className="text-sm font-mono text-teal-dark">
              abhanidevansh@gmail.com
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/devansh-abhani/"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-between rounded-md border border-line px-4 py-3 hover:border-teal transition-colors"
          >
            <span className="text-sm font-medium text-ink">LinkedIn</span>
            <span className="text-sm font-mono text-teal-dark">
              /in/devansh-abhani
            </span>
          </a>
          <a
            href="https://github.com/abhanidevansh"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-between rounded-md border border-line px-4 py-3 hover:border-teal transition-colors"
          >
            <span className="text-sm font-medium text-ink">GitHub</span>
            <span className="text-sm font-mono text-teal-dark">
              @abhanidevansh
            </span>
          </a>
          <a
            href="https://github.com/abhanidevansh"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring flex items-center justify-between rounded-md border border-line px-4 py-3 hover:border-teal transition-colors"
          >
            <span className="text-sm font-medium text-ink">GitHub</span>
            <span className="text-sm font-mono text-teal-dark">
              @abhanidevansh
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
