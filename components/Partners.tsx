const partners = [
  { name: "National education authority", role: "Strategic alignment and policy support." },
  { name: "Local school networks", role: "Implementation hubs for learning communities." },
  { name: "Research partners", role: "Monitoring, evaluation, and learning insights." },
];

export default function Partners() {
  return (
    <section id="partners" className="container scroll-mt-24 py-16">
      <div className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-700">Partners</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 sm:text-5xl">
            Partnerships and networks that accelerate system-wide education progress.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {partners.map((partner) => (
            <article key={partner.name} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{partner.name}</p>
              <p className="mt-4 text-slate-700">{partner.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
