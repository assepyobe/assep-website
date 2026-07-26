import { Award, Users } from "lucide-react";

const leaders = [
  { title: "Program leadership", description: "Clear roles for coordination, mentoring, and local impact." },
  { title: "Field support", description: "Operational guidance for school leaders and teacher teams." },
  { title: "Partner coordination", description: "Methods for aligning partners and funding with delivery priorities." },
];

export default function Leadership() {
  return (
    <section id="leadership" className="container scroll-mt-24 py-16">
      <div className="space-y-10">
        <div className="max-w-3xl">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-700">Leadership</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-950 sm:text-5xl">
            Designed for strong leadership, teacher agency, and system-level implementation.
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {leaders.map((item) => (
            <article key={item.title} className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-700 text-white">
                {item.title.includes("Program") ? <Award size={20} /> : <Users size={20} />}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-3 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
