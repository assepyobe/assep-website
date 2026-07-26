import { motion } from "framer-motion";
import { ShieldCheck, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="container pt-16">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-800 shadow-soft">
            <Sparkles className="h-4 w-4" />
            Transforming teacher development and national education pathways.
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-slate-500">
              National education advancement
            </p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl">
              Build stronger schools with modern leadership, learning, and community impact.
            </h1>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-700">
            <p>
              A central platform for ASSEP transformation, designed to support educators, leaders, and partners with clear program experience, accountability, and growth pathways.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#programs"
              className="inline-flex items-center justify-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
            >
              Explore programs
            </a>
            <a
              href="#resources"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300"
            >
              View resources
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft"
        >
          <div className="flex items-center justify-between gap-4 rounded-3xl bg-brand-900/5 p-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-700">
                Program readiness
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-950">
                Ready for cohort planning and national delivery.
              </p>
            </div>
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-brand-700 text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
          </div>
          <div className="mt-8 space-y-4 text-sm text-slate-600">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-900">Leadership development</p>
              <p>Design, measure, and grow leadership talent within schools and communities.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="font-semibold text-slate-900">Teacher engagement</p>
              <p>Support professional learning with clear milestones and classroom impact.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
