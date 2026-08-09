import StackLayers from "./StackLayers";

export default function Hero() {
  return (
    <section id="top" className="relative max-w-content mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-32 -left-20 h-64 w-64 rounded-full bg-rust/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative grid md:grid-cols-[1.15fr,0.85fr] gap-12 md:gap-8 items-center">
        <div>
          <p className="eyebrow rise mb-4">// full-stack developer</p>
          <h1 className="rise rise-delay-1 font-display text-4xl sm:text-5xl md:text-[3.4rem] leading-[1.08] font-semibold text-ink">
            I build the whole stack —
            <br />
            front to back.
          </h1>
          <p className="rise rise-delay-2 mt-6 text-lg text-muted max-w-lg leading-relaxed">
            Next.js and React on the surface, ASP.NET Core underneath, and PostgreSQL
            holding it all together. I help teams and founders ship reliable web
            applications end to end.
          </p>
          <div className="rise rise-delay-3 mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="focus-ring inline-flex items-center rounded-md bg-ink hover:bg-teal-dark text-white text-sm font-medium px-5 py-3 transition-colors"
            >
              See my work
            </a>
            <a
              href="/Devansh_Abhani_Resume.pdf"
              download
              className="focus-ring inline-flex items-center rounded-md border border-ink/15 hover:border-teal hover:text-teal text-sm font-medium px-5 py-3 transition-colors"
            >
              Download Resume
            </a>
          </div>
          <p className="rise rise-delay-4 mt-6 text-sm text-muted font-mono">
            Ahmedabad, India · available for freelance work
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="w-full rounded-2xl border border-line bg-white/60 p-6 md:p-7 shadow-sm">
            <p className="eyebrow mb-5">the stack</p>
            <StackLayers />
          </div>
        </div>
      </div>
    </section>
  );
}
