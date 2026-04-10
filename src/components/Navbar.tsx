"use client";

import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";

const links = [
  { href: "#oferta", label: "Oferta" },
  { href: "#jak-to-dziala", label: "Jak to działa" },
  { href: "#opinie", label: "Opinie" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-2 bg-white/90 backdrop-blur-lg shadow-lg shadow-sky-900/5"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3 cursor-pointer group">
          <div className="relative w-9 h-9">
            <div className={`absolute inset-0 rounded-full transition-colors duration-500 ${scrolled ? "bg-sky-100" : "bg-white/20"}`} />
            <svg viewBox="0 0 36 36" className="relative w-9 h-9" fill="none">
              <path d="M4 26c5-8 14-8 18 0s9 8 9 0" stroke="#0EA5E9" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M4 21c5-8 14-8 18 0s9 8 9 0" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" opacity="0.5"/>
              <path d="M18 6 L18 22 M11 11 L18 6 L25 11" stroke={scrolled ? "#0C4A6E" : "white"} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span
            className={`font-[family-name:var(--font-barlow-condensed)] font-bold text-2xl tracking-widest uppercase transition-colors duration-500 ${
              scrolled ? "text-[#0C4A6E]" : "text-white"
            }`}
          >
            Szuwarek
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`font-[family-name:var(--font-barlow)] text-sm font-500 tracking-wider uppercase transition-colors duration-200 cursor-pointer hover:text-[#0EA5E9] ${
                scrolled ? "text-[#0C4A6E]" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="tel:+48600000000"
          className="hidden md:flex items-center gap-2 bg-[#F97316] hover:bg-[#EA6C0A] text-white font-[family-name:var(--font-barlow-condensed)] font-bold text-sm uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-200 cursor-pointer shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105"
        >
          <Phone className="w-4 h-4" />
          Zadzwoń
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden cursor-pointer transition-colors duration-200 ${scrolled ? "text-[#0C4A6E]" : "text-white"}`}
          aria-label="Menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-white/95 backdrop-blur-lg border-t border-sky-100 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="font-[family-name:var(--font-barlow-condensed)] font-semibold text-lg uppercase tracking-wider text-[#0C4A6E] hover:text-[#0EA5E9] transition-colors cursor-pointer"
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:+48600000000"
            className="flex items-center justify-center gap-2 bg-[#F97316] text-white font-[family-name:var(--font-barlow-condensed)] font-bold uppercase tracking-wider px-6 py-3 rounded-full cursor-pointer mt-2"
          >
            <Phone className="w-4 h-4" />
            Zadzwoń teraz
          </a>
        </div>
      </div>
    </header>
  );
}
