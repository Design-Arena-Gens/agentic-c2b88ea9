const navItems = [
  { id: "abstract", label: "Abstract" },
  { id: "introduction", label: "Introduction" },
  { id: "literature-review", label: "Literature Review" },
  { id: "methodology", label: "Methodology" },
  { id: "results", label: "Results" },
  { id: "discussion", label: "Discussion" },
  { id: "conclusion", label: "Conclusion" }
];

export function Hero() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12 sm:px-10">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-primary-dark">
            Manuscript Draft
          </p>
          <h1 className="mt-4 text-4xl font-bold text-slate-900 sm:text-5xl">
            Regenerative Strategies in Repair Welding for Critical
            Infrastructure
          </h1>
          <p className="mt-3 text-lg text-slate-700">
            Prepared as a high-standard research manuscript emphasizing
            industrial relevance, experimental rigor, and sustainability
            considerations for structural repair through advanced welding
            processes.
          </p>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <a
              key={item.id}
              className="rounded-full border border-slate-200 px-4 py-2 transition hover:border-primary hover:text-primary"
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex flex-wrap gap-6 text-sm text-slate-500">
          <div>
            <span className="font-semibold text-slate-700">Lead Author:</span>{" "}
            Dr. Priya Anand
          </div>
          <div>
            <span className="font-semibold text-slate-700">Co-Authors:</span>{" "}
            Rahul Menon, Elena García, Prof. Tobias Klein
          </div>
          <div>
            <span className="font-semibold text-slate-700">
              Correspondence:
            </span>{" "}
            priya.anand@materialslab.org
          </div>
        </div>
      </div>
    </header>
  );
}
