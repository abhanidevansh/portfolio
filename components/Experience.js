import LayerDivider from "./LayerDivider";
import Reveal from "./Reveal";

const ROLES = [
  {
    role: "Trainee Engineer (.NET Developer)",
    org: "Silver Touch Technologies Ltd.",
    time: "Jul 2025 — Present",
    desc: "Building APIs, frontend features, and database logic for a large-scale, multi-tenant platform.",
  },
  {
    role: "Trainee Software Engineer (Internship)",
    org: "Silver Touch Technologies Ltd.",
    time: "Jan 2025 — Jun 2025",
    desc: "Started on the same team, ramping up on ASP.NET Core, PostgreSQL, and GraphQL/Hasura.",
  },
  {
    role: "Web Developer Intern",
    org: "Tatvasoft",
    time: "Jun 2024 — Jul 2024",
    desc: "Built a full-stack CRUD app with Angular, ASP.NET Core, and PostgreSQL, with JWT auth.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-content mx-auto px-6 py-16 md:py-20">
      <p className="eyebrow mb-2">experience</p>
      <LayerDivider />
      <h2 className="mt-6 font-display text-2xl md:text-3xl font-semibold text-ink">
        Where the skills come from.
      </h2>
      <div className="mt-10 space-y-8">
        {ROLES.map((role, i) => (
          <Reveal key={role.role + role.time} delay={i * 0.1}>
            <div className="grid sm:grid-cols-[180px,1fr] gap-3 sm:gap-8 border-l-2 border-line pl-5 sm:pl-8 relative">
              <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-teal" />
              <p className="text-sm font-mono text-muted">{role.time}</p>
              <div>
                <h3 className="font-display font-semibold text-ink">{role.role}</h3>
                <p className="text-sm text-teal-dark font-medium mb-1">{role.org}</p>
                <p className="text-muted text-sm leading-relaxed">{role.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
