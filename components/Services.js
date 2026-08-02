import LayerDivider from "./LayerDivider";

const SERVICES = [
  {
    title: "Full-Stack Web Apps",
    layer: "interface + api + data",
    desc: "A complete web app built with Next.js/React on the frontend and ASP.NET Core on the backend, wired to a properly designed database.",
  },
  {
    title: "API Development & Integration",
    layer: "api",
    desc: "REST or GraphQL APIs built or extended, including Hasura setup, so your frontend can talk to your data reliably.",
  },
  {
    title: "Database Design & Optimization",
    layer: "data",
    desc: "Schema design, stored procedures, and query tuning in PostgreSQL or SQL Server — built to stay fast as your data grows.",
  },
  {
    title: "Bug Fixes & New Features",
    layer: "interface + api",
    desc: "Stepping into an existing .NET, React, or Next.js codebase to fix issues or ship a scoped feature without breaking what already works.",
  },
];

export default function Services() {
  return (
    <section id="services" className="max-w-content mx-auto px-6 py-16 md:py-20">
      <p className="eyebrow mb-2">services</p>
      <LayerDivider />
      <h2 className="mt-6 font-display text-2xl md:text-3xl font-semibold text-ink">
        What I can build for you.
      </h2>
      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {SERVICES.map((service) => (
          <div
            key={service.title}
            className="rounded-xl border border-line bg-white/50 p-6 hover:border-teal/50 transition-colors"
          >
            <span className="eyebrow">{service.layer}</span>
            <h3 className="font-display font-semibold text-ink text-lg mt-2 mb-2">
              {service.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
