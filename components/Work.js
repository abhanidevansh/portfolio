import LayerDivider from "./LayerDivider";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="max-w-content mx-auto px-6 py-16 md:py-20">
      <p className="eyebrow mb-2">work</p>
      <LayerDivider />
      <h2 className="mt-6 font-display text-2xl md:text-3xl font-semibold text-ink">
        What's coming next.
      </h2>
      <div className="mt-10">
        <Reveal>
          <div className="rounded-xl border border-dashed border-teal/40 bg-teal-light/30 p-8 max-w-xl">
            <span className="eyebrow mb-2 inline-block">in progress</span>
            <h3 className="font-display font-semibold text-ink text-lg mb-2">
              Expense Tracker
            </h3>
            <p className="text-muted text-sm leading-relaxed">
              My first full personal project since going full-stack professionally —
              a budgeting and expense management app. Built end to end, top of the
              stack to bottom. Coming soon.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
