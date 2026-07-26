'use client';

import { AnimatePresence, motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Statistics from "@/components/Statistics";
import About from "@/components/About";
import Leadership from "@/components/Leadership";
import Programs from "@/components/Programs";
import Partners from "@/components/Partners";
import Resources from "@/components/Resources";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const stats = [
  { label: "Learners engaged", value: "Ready for real numbers" },
  { label: "Certified educators", value: "Ready for real numbers" },
  { label: "National partners", value: "Ready for real numbers" },
  { label: "Program outcomes", value: "Ready for real numbers" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-24 py-10"
        >
          <Hero />
          <Statistics stats={stats} />
          <About />
          <Leadership />
          <Programs />
          <Partners />
          <Resources />
          <CTA />
          <Footer />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
