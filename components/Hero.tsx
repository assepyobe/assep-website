import Image from "next/image";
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
          <div className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-xl hover:shadow-2xl transition-all duration-300">
  <div className="inline-flex items-center gap-2 rounded-full bg-green-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
    <Sparkles className="h-4 w-4" />
    Official Website (Beta)
  </div>

  <p className="mt-4 text-base text-slate-700">
    Welcome to the official website of the
    <strong> ACADEMIC SUPPORT AND SKILL ENHANCEMENT PROGRAMME (ASSEP)</strong>
  </p>

  <p className="mt-2 text-sm text-slate-600">
    This website is currently under active development and was unveiled during
    the 2026 ASSEP / 1 Million Teachers Graduation Ceremony. Additional
    programmes, resources and services will be added soon.
  </p>
    </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-brand-700 font-semibold">
  Academic Support and Skill Enhancement Programme (ASSEP)
</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl">
  ASSEP YOBE STATE CHAPTER
</h1>

<p className="mt-5 max-w-3xl text-xl font-medium leading-8 text-brand-700">
  Empowering educators, strengthening science education, and building a future
  of innovation, collaboration, and professional excellence across Yobe State.
</p>
          </div>
          <div className="space-y-6 text-lg leading-8 text-slate-700">
            <p>
  Welcome to the official website of the <strong>Academic Support and Skill
  Enhancement Programme (ASSEP), Yobe State Chapter.</strong> Our mission is to
  improve the quality of science education through teacher capacity building,
  collaboration, innovation, mentorship, and sustainable partnerships that
  positively impact schools and communities across Yobe State.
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
          <div className="mt-12">
  <p className="mb-6 text-sm font-bold uppercase tracking-[0.3em] text-slate-500">
    Strategic Partners
  </p>

  <div className="flex flex-wrap items-center gap-10">
    <Image
      src="/images/assep-logo.png"
      alt="ASSEP Logo"
      width={170}
      height={70}
    />

    <Image
      src="/images/1mt-logo.png"
      alt="1 Million Teachers"
      width={190}
      height={70}
    />

    <Image
      src="/images/nedc-logo.png"
      alt="North East Development Commission"
      width={95}
      height={95}
    />
  </div>
</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300"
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
            <div className="rounded-3xl bg-slate-50 p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <p className="font-semibold text-slate-900">Leadership development</p>
              <p>Design, measure, and grow leadership talent within schools and communities.</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5 shadow-lg hover:shadow-xl transition-all duration-300">
              <p className="font-semibold text-slate-900">Teacher engagement</p>
              <p>Support professional learning with clear milestones and classroom impact.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
