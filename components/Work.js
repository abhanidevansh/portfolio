import LayerDivider from "./LayerDivider";

// Add new projects here as they're finished — each card follows the same shape.
const PROJECTS = [
  {
    title: "Personal Portfolio Site",
    stack: ["HTML", "CSS", "JavaScript"],
    desc: "A responsive personal site to showcase projects and skills — an earlier version of the ideas behind this one.",
    link: null,
  },
  {
    title: "Drawing / Paint Web App",
    stack: ["HTML", "CSS", "JavaScript"],
    desc: "A browser-based drawing tool with pencil, brush, eraser, and shape tools, plus image download support.",
    link: null,
  },
];

export default function Work() {
  return (
    <section id="work" className="max-w-content mx-auto px-6 py-16 md:py-20">
      <p className="eyebrow mb-2">work</p>
      <LayerDivider />
      <h2 className="mt-6 font-display text-2xl md:text-3xl font-semibold text-ink">
        Things I've built.
      </h2>
      <div className="mt-10 grid sm:grid-cols-2 gap-5">
        {PROJECTS.map((project) => (
          <div key={project.title} className="rounded-xl border border-line bg-white/50 p-6">
            <h3 className="font-display font-semibold text-ink text-lg mb-2">
              {project.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-4">{project.desc}</p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-teal-light text-teal-dark"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-xl border border-dashed border-line/80 p-6 flex flex-col items-start justify-center">
          <span className="eyebrow mb-2">next up</span>
          <p className="text-muted text-sm leading-relaxed">
            Currently taking on new freelance projects — this slot is reserved for
            the next one.
          </p>
        </div>
      </div>
    </section>
  );
}
