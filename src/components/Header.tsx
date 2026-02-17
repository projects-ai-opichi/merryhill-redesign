"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, siteConfig } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="container-lg mx-auto flex items-center justify-between px-5 py-4 lg:px-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold" style={{ color: "var(--color-primary)" }}>
          <span className="text-3xl">🌳</span>
          {siteConfig.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-sm font-medium text-gray-600 hover:text-[var(--color-primary)] transition-colors">
              {n.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary text-sm !py-2 !px-5">
            Schedule a Tour
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav className="md:hidden border-t border-gray-100 bg-white px-5 pb-6 pt-3 space-y-4">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block text-base font-medium text-gray-700 hover:text-[var(--color-primary)]">
              {n.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary text-sm !py-2 !px-5 w-full text-center">
            Schedule a Tour
          </Link>
        </nav>
      )}
    </header>
  );
}
