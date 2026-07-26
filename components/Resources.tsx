const resources = [
  { title: "Guides and frameworks", summary: "Curriculum, leadership, and classroom support resources." },
  { title: "Training materials", summary: "Delivery-ready materials for cohorts, facilitators, and mentors." },
  { title: "Monitoring tools", summary: "Templates, dashboards, and evidence-gathering guides." },
];

export default function Resources() {
  return (
    <section id="resources" className="container scroll-mt-24 py-16">
      <div className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-700">Resources</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 sm:text-5xl">
            Resources and tools built for practical program delivery and tracking.
          </h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((resource) => (
            <article key={resource.title} className="rounded-[2rem] bg-white p-8 shadow-soft">
              <h3 className="text-xl font-semibold text-slate-950">{resource.title}</h3>
              <p className="mt-4 text-slate-600">{resource.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
