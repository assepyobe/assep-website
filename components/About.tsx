export default function About() {
  return (
    <section id="about" className="container scroll-mt-24 py-16">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.28em] text-brand-700">About ASSEP</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 sm:text-5xl">
            A high-impact platform for educator development and school system transformation.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
            Build consistency across programs, nurture leadership capacity, and connect learning to measurable outcomes.
          </p>
        </div>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-soft">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Program alignment</h3>
              <p className="mt-3 text-slate-600">Align school priorities with national teacher development goals and learning outcomes.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-slate-950">Community value</h3>
              <p className="mt-3 text-slate-600">Support strong partnerships that build educator confidence and learner success.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
