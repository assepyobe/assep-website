export default function CTA() {
  return (
    <section className="container scroll-mt-24 py-16">
      <div className="rounded-[2rem] bg-brand-900 px-8 py-16 text-white shadow-soft sm:px-12">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-brand-200">Next step</p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight">Create stronger teacher development systems with ASSEP.</h2>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-end">
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900 transition hover:bg-slate-100">
              Request collaboration
            </a>
            <a href="#resources" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              Browse resources
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
