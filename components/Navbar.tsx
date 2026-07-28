import Image from "next/image";
import Link from "next/link";
import { Menu } from "lucide-react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Leadership", href: "#leadership" },
  { label: "Partners", href: "#partners" },
  { label: "Resources", href: "#resources" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/95 backdrop-blur-xl py-2">
      <div className="container flex items-center justify-between gap-8 py-4">
       <Link
  href="#top"
  className="flex items-center gap-5"
>
  <Image
    src="/images/assep-logo.png"
    alt="ASSEP Logo"
    width={220}
    height={73}
    priority
  />

  <div className="hidden lg:block">
    <h2 className="text-2xl font-bold text-brand-800">
      ASSEP YOBE STATE CHAPTER
    </h2>

    <p className="text-sm text-slate-600">
      Academic Support and Skill Enhancement Programme (ASSEP)
    </p>
  </div>
</Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-brand-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <button className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-soft md:hidden">
          <Menu size={20} />
        </button>
      </div>
    </header>
  );
}
