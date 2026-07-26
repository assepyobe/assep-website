const programs = [
  { title: "Professional learning", description: "Structured pathways for teacher skill development and classroom practice." },
  { title: "Leadership pathways", description: "Cohort-based support for school leaders and system coaches." },
  { title: "Community partnerships", description: "Engagement models for local education stakeholders and funders." },
];

export default function Programs() {
  return (
    <section id="programs" className="container scroll-mt-24 py-16">
      <div className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-700">Programs</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 sm:text-5xl">
            Core program areas built for educator growth and accountable results.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {programs.map((program) => (
            <article key={program.title} className="rounded-[2rem] bg-white p-8 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-950">{program.title}</h3>
              <p className="mt-4 text-slate-600">{program.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
