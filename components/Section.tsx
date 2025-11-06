type SectionProps = {
  id: string;
  title: string;
  children: React.ReactNode;
};

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="mx-auto flex max-w-5xl flex-col gap-4 py-10">
      <div className="flex items-center gap-4">
        <div className="h-8 w-1 rounded bg-accent" />
        <h2 className="text-3xl font-bold">{title}</h2>
      </div>
      <div className="space-y-4 text-lg leading-relaxed text-slate-800">
        {children}
      </div>
    </section>
  );
}
