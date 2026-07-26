import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Leadership", href: "#leadership" },
  { label: "Partners", href: "#partners" },
  { label: "Resources", href: "#resources" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-12">
      <div className="container grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.28em] text-brand-700">ASSEP Platform</p>
          <p className="max-w-xl text-slate-700">
            A platform created to support educator progression, leadership development, and partner collaboration at scale.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-900">Explore</p>
            <div className="mt-4 flex flex-col gap-3 text-slate-600">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-brand-700">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-900">Contact</p>
            <p className="mt-4 text-slate-600">Ready for partnership details and program next steps.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
