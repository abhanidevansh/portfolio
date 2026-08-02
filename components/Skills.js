import LayerDivider from "./LayerDivider";

const GROUPS = [
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript", "HTML5 / CSS3"],
  },
  {
    title: "Backend",
    items: ["ASP.NET Core (.NET 8)", "REST APIs", "GraphQL", "Hasura", "Microservices"],
  },
  {
    title: "Database",
    items: ["PostgreSQL", "SQL Server", "Stored Procedures", "Query Optimization"],
  },
  {
    title: "Testing & Tools",
    items: ["xUnit", "NUnit", "Git / GitHub", "Agile / Scrum"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-content mx-auto px-6 py-16 md:py-20">
      <p className="eyebrow mb-2">skills</p>
      <LayerDivider />
      <h2 className="mt-6 font-display text-2xl md:text-3xl font-semibold text-ink">
        The toolkit, layer by layer.
      </h2>
      <div className="mt-10 grid sm:grid-cols-2 gap-8">
        {GROUPS.map((group) => (
          <div key={group.title} className="rounded-xl border border-line bg-white/50 p-6">
            <h3 className="font-display font-semibold text-ink mb-4">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="text-sm font-mono px-3 py-1.5 rounded-md bg-teal-light text-teal-dark"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
