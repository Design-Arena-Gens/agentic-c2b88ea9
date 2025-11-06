const highlights = [
  {
    title: "Hybrid laser-arc repair protocol",
    description:
      "Establishes a hybrid laser-arc welding sequence that shortens repair cycle time by 32% while mitigating thermal distortion in high-strength low-alloy steels."
  },
  {
    title: "Prognostic heat input model",
    description:
      "Introduces a physics-informed digital twin for predicting heat-affected zone resilience, validated against in-situ thermography and residual stress mapping."
  },
  {
    title: "Sustainability benchmarking",
    description:
      "Quantifies embodied carbon savings of repair welding versus component replacement, providing a decision framework for asset life-extension."
  }
];

export function ContributionHighlights() {
  return (
    <section className="bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 sm:px-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-300">
            Key Contributions
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white">
            Advancing repair welding through hybrid processes, predictive
            analytics, and sustainability metrics.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {highlights.map((highlight) => (
            <article
              key={highlight.title}
              className="flex flex-col gap-4 rounded-2xl bg-white/5 p-6 text-slate-200 shadow-lg shadow-primary/10 backdrop-blur"
            >
              <h3 className="text-xl font-semibold text-white">
                {highlight.title}
              </h3>
              <p className="text-base leading-relaxed">{highlight.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
