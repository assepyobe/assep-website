type Statistic = {
  label: string;
  value: string;
};

export default function Statistics({ stats }: { stats: Statistic[] }) {
  return (
    <section id="statistics" className="container">
      <div className="grid gap-6 lg:grid-cols-4">
        {stats.map((item) => (
          <article key={item.label} className="rounded-[2rem] bg-white p-8 text-slate-900 shadow-soft">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">{item.label}</p>
            <p className="mt-4 text-3xl font-semibold text-slate-950">{item.value}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
