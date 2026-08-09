import LayerDivider from "./LayerDivider";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="max-w-content mx-auto px-6 py-16 md:py-20">
      <p className="eyebrow mb-2">about</p>
      <LayerDivider />
      <Reveal>
        <div className="mt-6 grid md:grid-cols-[0.9fr,1.1fr] gap-8 md:gap-14">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink leading-snug">
            A developer who's comfortable at every layer of the app.
          </h2>
          <div className="text-muted leading-relaxed space-y-4">
            <p>
              I'm a full-stack developer working primarily with ASP.NET Core, Next.js,
              React, and PostgreSQL. Over the past year and a half I've built and
              maintained APIs, frontend features, and database logic for a large-scale
              production platform — the kind of work where a small schema mistake or
              a slow query shows up immediately for real users.
            </p>
            <p>
              That's shaped how I build: I care about the whole path a piece of data
              takes, from a form on the screen to the row in the database and back.
              I'm now taking on freelance projects where I can bring that same
              end-to-end thinking to smaller teams and independent founders.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
