import Link from "next/link";
import { nav, siteConfig } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-text)] text-gray-300 section-pad">
      <div className="container-lg grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <p className="text-lg font-bold text-white flex items-center gap-2"><span className="text-2xl">🌳</span> {siteConfig.name}</p>
          <p className="mt-3 text-sm leading-relaxed">Nurturing confident learners through a joyful blend of play and academics since {siteConfig.foundedYear}.</p>
        </div>

        {/* Links */}
        <div>
          <p className="text-sm font-semibold text-white mb-3">Quick Links</p>
          <ul className="space-y-2">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="text-sm hover:text-white transition-colors">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-sm font-semibold text-white mb-3">Get in Touch</p>
          <ul className="space-y-2 text-sm">
            <li>{siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}</li>
            <li>{siteConfig.phone}</li>
            <li>{siteConfig.hours}</li>
          </ul>
        </div>
      </div>

      <div className="container-lg mt-12 pt-6 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <p className="italic">Concept redesign prototype. Not affiliated with or endorsed by Merryhill School.</p>
      </div>
    </footer>
  );
}
